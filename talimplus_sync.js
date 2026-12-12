// ==========================================================================
// Ta'limPlus — Alohida ulanadigan modul (talimplus-sync.js)
// Eski script.js va style.css ga tegmasdan, index.html oxiriga ulanadi:
// <script src="talimplus-sync.js"></script>
// ==========================================================================
(function () {
    const SERVER_KEY = 'talimplus_server_url';

    function getServerUrl() {
        const input = document.getElementById('admin-server-url');
        const fromInput = input ? input.value.trim().replace(/\/+$/, '') : '';
        const saved = (localStorage.getItem(SERVER_KEY) || '').trim().replace(/\/+$/, '');
        return fromInput || saved;
    }

    // 1. Admin oynasiga Login maydonini avtomatik qo'shish (agar HTML da bo'lmasa)
    function ensureAdminLoginField() {
        const secretInput = document.getElementById('admin-secret-code');
        if (!secretInput || document.getElementById('admin-login-input')) return;

        const group = document.createElement('div');
        group.className = 'input-group';
        group.innerHTML =
            '<label>Admin Logini (botdagi "🔐 Saytga admin tayinlash" dan oling)</label>' +
            '<input type="text" id="admin-login-input" placeholder="admin_... (yoki bo\'sh qoldiring)">';

        const secretGroup = secretInput.closest('.input-group');
        if (secretGroup && secretGroup.parentNode) {
            secretGroup.parentNode.insertBefore(group, secretGroup);
        }
    }

    // 2. /api/tests ga ketadigan POST so'rovlarga admin_login ni avtomatik qo'shish
    const origFetch = window.fetch;
    window.fetch = function (resource, init) {
        try {
            const url = typeof resource === 'string' ? resource : (resource && resource.url) || '';
            if (url.includes('/api/tests') && init && init.method === 'POST' && typeof init.body === 'string') {
                const loginInput = document.getElementById('admin-login-input');
                const adminLogin = loginInput ? loginInput.value.trim() : '';
                const parsed = JSON.parse(init.body);
                if (parsed && parsed.admin_login === undefined) {
                    parsed.admin_login = adminLogin;
                    init = Object.assign({}, init, { body: JSON.stringify(parsed) });
                }
            }
        } catch (e) {
            // JSON bo'lmasa tegmaymiz
        }
        return origFetch.call(this, resource, init);
    };

    // 3. Server + Telegram zaxira kanali bilan sinxronlash API
    window.TaLimPlusSync = {
        getServerUrl: getServerUrl,

        async verifyAdmin(login, code) {
            const url = getServerUrl();
            if (!url) return { ok: true, localOnly: true };
            const res = await origFetch(url + '/api/admin-login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ admin_login: login || '', admin_code: code || '' })
            });
            return res.json();
        },

        async syncEmail(email) {
            const url = getServerUrl();
            if (!url || !email) return null;
            try {
                const res = await origFetch(url + '/api/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email: email })
                });
                const data = await res.json();
                if (data && data.ok && data.results) {
                    const local = JSON.parse(localStorage.getItem('talimplus_test_results') || '{}');
                    const merged = Object.assign({}, data.results, local);
                    localStorage.setItem('talimplus_test_results', JSON.stringify(merged));
                    return merged;
                }
            } catch (e) {
                console.warn('Email sync xatosi:', e);
            }
            return null;
        },

        async syncResult(email, resKey, score, total, pct, elapsed) {
            const url = getServerUrl();
            if (!url || !email || !resKey) return;
            try {
                await origFetch(url + '/api/results', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        email: email,
                        res_key: resKey,
                        score: score,
                        total: total,
                        pct: pct,
                        elapsed: elapsed || ''
                    })
                });
            } catch (e) {
                console.warn('Natija sync xatosi:', e);
            }
        }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', ensureAdminLoginField);
    } else {
        ensureAdminLoginField();
    }
})();