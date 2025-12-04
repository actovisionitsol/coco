
// score.js — Minimal scoring logic (ES Modules)
export function scoreEnneagram(items, responses){
  // items: [{ item_id, type_id, weight, reverse_scored }, ...]
  // responses: { [item_id]: 1..5 }
  const totals = {1:0,2:0,3:0,4:0,5:0,6:0,7:0,8:0,9:0};
  const strong = {1:0,2:0,3:0,4:0,5:0,6:0,7:0,8:0,9:0};
  const peak   = {1:0,2:0,3:0,4:0,5:0,6:0,7:0,8:0,9:0};

  for (const it of items){
    let v = Number(responses[it.item_id] || 0);
    if (!v) continue;
    if (it.reverse_scored) v = 6 - v;
    const w = Number(it.weight || 1);
    const t = it.type_id;
    totals[t] += v * w;
    if (v >= 4) strong[t]++;
    if (v > peak[t]) peak[t] = v;
  }

  const order = Object.keys(totals).map(Number).sort((a,b)=>{
    if (totals[b] !== totals[a]) return totals[b] - totals[a];
    if (peak[b]   !== peak[a])   return peak[b]   - peak[a];
    if (strong[b] !== strong[a]) return strong[b] - strong[a];
    return a - b;
  });

  const core = order[0];
  const leftWing  = ((core + 7 - 1) % 9) + 1;
  const rightWing = (core % 9) + 1;
  return { totals, order, core, wings:[leftWing, rightWing] };
}
