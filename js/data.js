/* Loads the member records from Supabase, then hands them to app.js.
   Reads: id, name, role, birthdate, avatar, address from the members table. */
var MEMBERS = [];

(function () {
  'use strict';
  var statusEl = document.getElementById('status');
  function say(msg) { if (statusEl) { statusEl.textContent = msg; statusEl.hidden = !msg; } }

  function configured() {
    return typeof SUPABASE_URL === 'string' && /^https:\/\/.+\.supabase\.co/.test(SUPABASE_URL) &&
      typeof SUPABASE_ANON_KEY === 'string' && SUPABASE_ANON_KEY.indexOf('YOUR-') !== 0;
  }

  function toMember(r) {
    return {
      id: String(r.id),
      name: r.name || 'Unnamed member',
      role: r.role || '',
      dob: r.birthdate ? String(r.birthdate).slice(0, 10) : '',
      photo: r.avatar || '',
      address: r.address || '',
      credentials: r.credentials || ''
    };
  }

  function whenReady(fn) {
    if (window.MG) fn(); else window.addEventListener('mg-ready', fn, { once: true });
  }

  function load() {
    if (!configured()) {
      whenReady(function () { say('Supabase is not set up yet. Add your project URL and key in js/supabase-config.js.'); });
      return;
    }
    say('Loading members…');
    var base = SUPABASE_URL.replace(/\/+$/, '') + '/rest/v1/' + encodeURIComponent(MEMBERS_TABLE) + '?order=name.asc&select=';
    var headers = { apikey: SUPABASE_ANON_KEY, Authorization: 'Bearer ' + SUPABASE_ANON_KEY };
    function get(cols) {
      return fetch(base + cols, { headers: headers }).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      });
    }
    // If the "credentials" column has not been added yet, still show the members without it.
    get('id,name,role,birthdate,avatar,address,credentials')
      .catch(function () { return get('id,name,role,birthdate,avatar,address'); })
      .then(function (rows) {
        var list = rows.map(toMember);
        whenReady(function () { say(''); window.MG.setMembers(list); });
      })
      .catch(function (err) {
        console.error('Could not load members:', err);
        whenReady(function () { say('Could not load the members right now. Please refresh the page.'); });
      });
  }
  load();
})();