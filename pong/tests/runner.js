/**
 * runner.js
 * Mini framework de tests — aucune dépendance externe.
 * Supporte : describe(), test(), expect().toBe / .not.toBe / etc.
 */

const Runner = (() => {
  const suites  = [];
  let   current = null;

  function describe(suiteName, fn) {
    current = { name: suiteName, tests: [] };
    suites.push(current);
    fn();
    current = null;
  }

  function test(label, fn) {
    const entry = { label, status: 'pass', error: null };
    try {
      fn();
    } catch (e) {
      entry.status = 'fail';
      entry.error  = e.message;
    }
    if (current) current.tests.push(entry);
  }

  /* ── expect() avec support de .not ─────────────────────── */

  function expect(received) {
    const fail = msg => { throw new Error(msg); };

    // Fabrique les assertions — negate=true pour .not
    function assertions(negate) {
      return {
        toBe(expected) {
          const ok = received === expected;
          if (negate ? ok : !ok)
            fail(negate
              ? `Attendu : différent de ${JSON.stringify(expected)}, reçu : ${JSON.stringify(received)}`
              : `Attendu : ${JSON.stringify(expected)}\nReçu    : ${JSON.stringify(received)}`);
        },
        toEqual(expected) {
          const ok = JSON.stringify(received) === JSON.stringify(expected);
          if (negate ? ok : !ok)
            fail(negate
              ? `Attendu : différent de ${JSON.stringify(expected)}`
              : `Attendu : ${JSON.stringify(expected)}\nReçu    : ${JSON.stringify(received)}`);
        },
        toBeTruthy() {
          const ok = !!received;
          if (negate ? ok : !ok)
            fail(negate
              ? `Attendu falsy, reçu : ${received}`
              : `Attendu truthy, reçu : ${received}`);
        },
        toBeFalsy() {
          const ok = !received;
          if (negate ? ok : !ok)
            fail(negate
              ? `Attendu truthy, reçu : ${received}`
              : `Attendu falsy, reçu : ${received}`);
        },
        toBeGreaterThan(n) {
          const ok = received > n;
          if (negate ? ok : !ok)
            fail(`Attendu ${received} ${negate ? '<=' : '>'} ${n}`);
        },
        toBeLessThan(n) {
          const ok = received < n;
          if (negate ? ok : !ok)
            fail(`Attendu ${received} ${negate ? '>=' : '<'} ${n}`);
        },
        toBeCloseTo(expected, precision = 5) {
          const ok = Math.abs(received - expected) <= Math.pow(10, -precision);
          if (negate ? ok : !ok)
            fail(`Attendu ${negate ? 'différent de' : '≈'} ${expected}, reçu ${received}`);
        },
        toContain(str) {
          const ok = String(received).includes(str);
          if (negate ? ok : !ok)
            fail(`"${received}" ${negate ? 'contient' : 'ne contient pas'} "${str}"`);
        },
        toHaveLength(n) {
          const ok = received.length === n;
          if (negate ? ok : !ok)
            fail(`Longueur ${negate ? 'attendue ≠' : 'attendue ='} ${n}, reçu ${received.length}`);
        },
        toBeDefined() {
          const ok = received !== undefined;
          if (negate ? ok : !ok)
            fail(negate ? `Attendu undefined` : `Valeur undefined inattendue`);
        },
      };
    }

    const base = assertions(false);
    base.not   = assertions(true);
    return base;
  }

  /* ── Rendu HTML ─────────────────────────────────────────── */

  function render(containerId) {
    const root  = document.getElementById(containerId);
    let total = 0, passed = 0, failed = 0;

    suites.forEach(suite => {
      const suiteEl  = document.createElement('div');
      suiteEl.className = 'suite';

      const title = document.createElement('h2');
      title.className   = 'suite-title';
      title.textContent = suite.name;
      suiteEl.appendChild(title);

      suite.tests.forEach(t => {
        total++;
        if (t.status === 'pass') passed++; else failed++;

        const row   = document.createElement('div');
        row.className = `test-row ${t.status}`;

        const label = document.createElement('span');
        label.className   = 'test-label';
        label.textContent = `${t.status === 'pass' ? '✓' : '✗'} ${t.label}`;
        row.appendChild(label);

        if (t.error) {
          const err = document.createElement('pre');
          err.className   = 'test-error';
          err.textContent = t.error;
          row.appendChild(err);
        }

        suiteEl.appendChild(row);
      });

      root.appendChild(suiteEl);
    });

    const summary = document.getElementById('summary');
    summary.className   = failed > 0 ? 'summary fail' : 'summary pass';
    summary.textContent = failed > 0
      ? `${passed} / ${total} passés  —  ${failed} échec(s)`
      : `${passed} / ${total} tests passés ✓`;
  }

  return { describe, test, expect, render };
})();

const describe = Runner.describe;
const test     = Runner.test;
const expect   = Runner.expect;
