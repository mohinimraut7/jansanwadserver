// ── Mayor / Deputy Mayor (महापौर / उपमहापौर) ओळखणे ──
// Mayor login चा role "Mayor" असतो; Deputy Mayor सहसा role "corporator" + designation "Deputy Mayor".
// म्हणून role आणि designation दोन्ही तपासतो. "Dy. Mayor", "DEPUTY-MAYOR" → सगळे एकसारखे.

const MAYOR = ["mayor", "महापौर"];
const DEPUTY_MAYOR = ["deputy mayor", "dy mayor", "dymayor", "उपमहापौर", "उप महापौर"];

const normalize = (v) =>
  String(v || "").toLowerCase().replace(/[._\-]+/g, " ").replace(/\s+/g, " ").trim();

const has = (user, list) => [user?.role, user?.designation].map(normalize).some((v) => list.includes(v));

const isMayor = (user) => has(user, MAYOR);
const isDeputyMayor = (user) => has(user, DEPUTY_MAYOR);
const isMayorOrDeputy = (user) => isMayor(user) || isDeputyMayor(user);

module.exports = { isMayor, isDeputyMayor, isMayorOrDeputy };
