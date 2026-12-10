import assert from 'node:assert/strict';
import { parseWrappedImport } from '../src/lib/wrapped-import.ts';
const recap={name:'Test',agent:'Muse',quotes:['A {brace}, "quote", and \\ path.']};const json=JSON.stringify(recap);
assert.deepEqual(parseWrappedImport(json),recap);
assert.deepEqual(parseWrappedImport('Here is your JSON.\n```json\n'+json+'\n```\nThat is all.'),recap);
assert.deepEqual(parseWrappedImport('A {} example.\n'+JSON.stringify({recap})),recap);
assert.throws(()=>parseWrappedImport(json+json),/more than one/);
assert.throws(()=>parseWrappedImport(json.slice(0,-1)),/complete/);
console.log('Passed whole-response JSON import checks.');
