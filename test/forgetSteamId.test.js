const assert = require('node:assert/strict');
const test = require('node:test');
const { forgetSteamId } = require('../lib/forgetSteamId');

test('remove only the caller and do not rewrite an unchanged list', () => {
    let raw = JSON.stringify({ alice: 'one', bob: 'two' });
    let writes = 0;
    const storage = {
        readFileSync: () => raw,
        writeFileSync(file, value) {
            assert.equal(file, 'steamIdList.json');
            raw = value;
            writes++;
        },
    };

    assert.equal(forgetSteamId('alice', storage), true);
    assert.deepEqual(JSON.parse(raw), { bob: 'two' });
    assert.equal(forgetSteamId('alice', storage), false);
    assert.equal(forgetSteamId('constructor', storage), false);
    assert.equal(writes, 1);
});

test('a missing file counts as an empty list but other errors reach the caller', () => {
    const storage = {
        readFileSync() {
            throw Object.assign(new Error('missing'), { code: 'ENOENT' });
        },
    };
    assert.equal(forgetSteamId('alice', storage), false);
    assert.throws(() => forgetSteamId('alice', { readFileSync: () => '{' }), SyntaxError);
    assert.throws(() => forgetSteamId('alice', { readFileSync: () => '[]' }), TypeError);
    assert.throws(() => forgetSteamId('alice', {
        readFileSync: () => '{"alice":"one"}',
        writeFileSync() { throw new Error('read only'); },
    }), /read only/);
});
