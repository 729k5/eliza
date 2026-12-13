// ============================================================
//  対話エンジン（画面とは無関係。入力文字列 → 返事 を決めるだけ）
//  改良のヒント：respond() の中身を変えると、返事の選び方が変わる
// ============================================================

class Eliza {
  constructor(script) {
    this.script = script;
    this.reset();
  }

  // 会話を最初の状態に戻す
  reset() {
    this.used = new Map();   // 規則ごとに「何回使ったか」（reply が配列のとき順番に使うため）
    this.fallbackCount = 0;
  }

  // 入力文に当てはまる規則を探す。当てはまったものを優先度の高い順に返す
  findMatches(text) {
    const hits = [];
    this.script.rules.forEach((rule, order) => {
      const m = rule.pattern.exec(text);
      if (m) hits.push({ rule, order, match: m });
    });
    // 優先度が高い順。同じなら台本で先に書いた方
    hits.sort((a, b) => (b.rule.priority || 0) - (a.rule.priority || 0) || a.order - b.order);
    return hits;
  }

  // 入力文に対する返事を返す
  respond(text) {
    const hits = this.findMatches(text);
    if (hits.length === 0) return this.fallback();

    const { rule, match } = hits[0];
    const reply = this.pick(rule, rule.reply);
    // 括弧で取り出した部分（なければマッチ全体）を {0} に差し込む
    const captured = (match[1] ?? match[0]).trim();
    return reply.split('{0}').join(captured || 'それ');
  }

  // reply が配列なら、使うたびに次の返事へ進む
  pick(key, reply) {
    if (!Array.isArray(reply)) return reply;
    const n = this.used.get(key) || 0;
    this.used.set(key, n + 1);
    return reply[n % reply.length];
  }

  // どの規則にも当てはまらないときの返事
  fallback() {
    const list = this.script.fallbacks;
    if (!list || list.length === 0) return 'そうなんですね。';
    return list[this.fallbackCount++ % list.length];
  }
}
