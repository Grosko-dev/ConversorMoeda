const dolar = 5.1;

const usdInput = document.querySelector("#usd");
const brlInput = document.querySelector("#brl");

// ---- Helpers ----
function parsePtNumber(value) {
  // remove separador de milhar e troca vírgula por ponto
  const s = String(value || "")
    .replace(/\./g, "")
    .replace(",", ".");
  const n = parseFloat(s);
  return isNaN(n) ? 0 : n;
}

function formatCurrency(value) {
  const n = typeof value === "number" ? value : parsePtNumber(value);
  return n.toLocaleString("pt-BR", {
    useGrouping: false,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

// ---- Conversão ----
function convert(type) {
  if (type === "usd-to-brl") {
    const usd = parsePtNumber(usdInput.value);
    const result = usd * dolar;
    brlInput.value = formatCurrency(result);
  } else if (type === "brl-to-usd") {
    const brl = parsePtNumber(brlInput.value);
    const result = brl / dolar;
    usdInput.value = formatCurrency(result);
  }
}

// ---- Eventos ----
usdInput.addEventListener("keyup", () => convert("usd-to-brl"));
brlInput.addEventListener("keyup", () => convert("brl-to-usd"));

usdInput.addEventListener("blur", () => {
  usdInput.value = formatCurrency(usdInput.value);
});
brlInput.addEventListener("blur", () => {
  brlInput.value = formatCurrency(brlInput.value);
});

// ---- Inicialização ----
usdInput.value = "1000,00";
convert("usd-to-brl");
