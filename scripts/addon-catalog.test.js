// addon-catalog.test.js checks how the sidebar groups the addons. Run it with `node scripts/addon-catalog.test.js`.
const assert = require('assert');
const { sidebarGroups, experimentalAddons } = require('./addon-catalog');

const addons = [
  { name: 'fluxcd', category: 'KubeVela', experimental: false },
  { name: 'crossplane', category: 'Cloud Resources', experimental: true },
  { name: 'cert-manager', category: 'Security', experimental: false },
  { name: 'argo', category: 'Security', experimental: true },
];

// Verified addons by category, KubeVela first; experimental ones aren't among them.
assert.deepStrictEqual(
  sidebarGroups(addons).map(([c, g]) => [c, g.map((a) => a.name)]),
  [['KubeVela', ['fluxcd']], ['Security', ['cert-manager']]],
);
// Experimental addons get a group of their own, by name, whatever their category.
assert.deepStrictEqual(experimentalAddons(addons).map((a) => a.name), ['argo', 'crossplane']);
console.log('addon-catalog: ok');
