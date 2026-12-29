const fs = require('node:fs');

function forgetSteamId(tag, storage = fs) {
    const file = 'steamIdList.json';
    let raw;
    try {
        raw = storage.readFileSync(file, 'utf8');
    } catch (error) {
        if (error.code === 'ENOENT') return false;
        throw error;
    }

    // /steamid and /lobby use the Discord tag as the key.
    const entries = JSON.parse(raw);
    if (!entries || typeof entries !== 'object' || Array.isArray(entries)) {
        throw new TypeError('Expected a Steam ID list keyed by Discord tag');
    }
    if (!Object.prototype.hasOwnProperty.call(entries, tag)) return false;

    delete entries[tag];
    storage.writeFileSync(file, JSON.stringify(entries));
    return true;
}

module.exports = { forgetSteamId };
