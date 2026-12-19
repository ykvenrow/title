const workerScope = self;
workerScope.onmessage = (event) => {
    const { points, maxOmissions = 4, maxChecks = 250_000 } = event.data;
    const n = points.length;
    if (n < 5) {
        workerScope.postMessage({ type: 'error', reason: 'At least five points are required to search while retaining four observations and locking endpoints.' });
        return;
    }
    const years = points.map(point => point.year);
    const values = points.map(point => point.value);
    const slope = (omitted) => {
        let sx = 0, sy = 0, sxx = 0, sxy = 0, count = 0;
        for (let i = 0; i < n; i += 1) {
            if (!omitted.has(i)) {
                const x = years[i], y = values[i];
                sx += x; sy += y; sxx += x * x; sxy += x * y; count += 1;
            }
        }
        const denominator = count * sxx - sx * sx;
        if (count < 3 || denominator <= 0) return null;
        return 10 * (count * sxy - sx * sy) / denominator;
    };
    const sign = (value) => Math.abs(value ?? 0) <= 1e-12 ? 0 : (value > 0 ? 1 : -1);
    const baseline = slope(new Set());
    if (sign(baseline) === 0) {
        workerScope.postMessage({ type: 'done', found: false, baseline, checked: 0, complete: true, reason: 'The full-record trend is flat; a strict sign reversal is undefined.' });
        return;
    }
    const interior = Array.from({ length: n - 2 }, (_, index) => index + 1);
    const maxK = Math.min(maxOmissions, interior.length - 2);
    let checked = 0;
    for (let k = 1; k <= maxK; k += 1) {
        const chosen = [], matches = [];
        let matchCount = 0, hitLimit = false;
        const walk = (from) => {
            if (hitLimit) return;
            if (chosen.length === k) {
                checked += 1;
                const result = slope(new Set(chosen));
                if (result !== null && sign(result) === -sign(baseline)) {
                    matchCount += 1;
                    if (matches.length < 12) matches.push({ years: chosen.map(index => years[index]), slopePerDecade: result, deltaPerDecade: result - baseline });
                }
                if (checked % 4000 === 0) workerScope.postMessage({ type: 'progress', k, checked, maxChecks, matches: matchCount });
                if (checked >= maxChecks) hitLimit = true;
                return;
            }
            for (let j = from; j <= interior.length - (k - chosen.length); j += 1) {
                chosen.push(interior[j]); walk(j + 1); chosen.pop();
                if (hitLimit) return;
            }
        };
        walk(0);
        if (matchCount > 0) {
            workerScope.postMessage({ type: 'done', found: true, minimumOmissions: k, baseline, matches, matchCount, checked, complete: !hitLimit, maxChecks });
            return;
        }
        if (hitLimit) {
            workerScope.postMessage({ type: 'done', found: false, baseline, checked, complete: false, maxChecks, reason: 'The search cap was reached before a reversal was found.' });
            return;
        }
    }
    workerScope.postMessage({ type: 'done', found: false, baseline, checked, complete: true, maxChecks, reason: `No strict reversal was found with up to ${maxK} omissions while retaining at least four observations and locking both endpoints.` });
};
export {};