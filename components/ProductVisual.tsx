import type { Product } from "@/lib/products";

// 演示阶段用 CSS 和 SVG 做产品视觉，不依赖外部图片。
// v2 纯白改版：白 / 浅灰影棚背景，产品只保留淡淡的天然材质色
// （浅木、石灰、炭灰），不再用饱和的彩色渐变。
// 以后接 Medusa 时，把这里换成后台返回的产品图片即可。

const palettes: Record<
  Product["shape"],
  { main: string; shade: string; line: string; detail: string }
> = {
  // linen / cardboard storage
  box: { main: "#ececec", shade: "#d9d9d9", line: "#b9b9b9", detail: "#8a8a8a" },
  // matte stoneware
  vase: { main: "#e3e1de", shade: "#c9c6c1", line: "#a8a49e", detail: "#7d7a74" },
  // pale oak
  tray: { main: "#ddc7a8", shade: "#c8ab84", line: "#a98a63", detail: "#ffffff" },
  // cotton rope
  basket: { main: "#e8e4dc", shade: "#d2cabd", line: "#b3a893", detail: "#8f8672" },
  // beech board
  board: { main: "#e0c9a6", shade: "#cda97c", line: "#b18f5f", detail: "#ffffff" },
  // paper shade
  lamp: { main: "#f2f2f0", shade: "#dededb", line: "#bcbcb8", detail: "#9a9a96" },
};

export function ProductVisual({
  product,
  large = false,
}: {
  product: Product;
  large?: boolean;
}) {
  const c = palettes[product.shape];
  if (product.image) {
  return (
    <div className={large ? "product-visual product-visual-large" : "product-visual"}>
      <img src={product.image} alt={product.name} />
    </div>
  );
}

  return (
    <div
      className={large ? "product-visual product-visual-large" : "product-visual"}
      role="img"
      aria-label={`${product.name} product illustration`}
    >
      <svg viewBox="0 0 240 180" aria-hidden="true">
        {/* studio floor line + soft shadow */}
        <line x1="16" y1="154" x2="224" y2="154" stroke="#e2e2e2" strokeWidth="1.5" />
        <ellipse cx="120" cy="154" rx="70" ry="8" fill="rgba(0,0,0,.08)" />
        {product.shape === "box" && (
          <>
            <rect x="58" y="64" width="124" height="84" fill={c.main} stroke={c.line} />
            <rect x="50" y="48" width="140" height="22" fill={c.shade} stroke={c.line} />
            <rect x="108" y="92" width="24" height="14" fill="none" stroke={c.detail} strokeWidth="2" />
            <line x1="58" y1="106" x2="182" y2="106" stroke={c.line} strokeWidth="1.5" />
          </>
        )}
        {product.shape === "vase" && (
          <>
            <path
              d="M104 44h32l6 24c16 16 22 34 17 56-4 18-20 28-39 28s-35-10-39-28c-5-22 1-40 17-56z"
              fill={c.main}
              stroke={c.line}
            />
            <path
              d="M120 44c-3-16-14-24-27-28M120 44c3-18 14-27 29-31M120 44c0-14 2-24 8-34"
              stroke="#9aa08f"
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
            />
            <ellipse cx="120" cy="44" rx="16" ry="3.5" fill={c.shade} />
          </>
        )}
        {product.shape === "tray" && (
          <>
            <path d="M44 106h152l-15 40H59z" fill={c.main} stroke={c.line} />
            <rect x="38" y="94" width="164" height="14" fill={c.shade} stroke={c.line} />
            <circle cx="92" cy="82" r="14" fill={c.detail} stroke={c.line} />
            <rect x="124" y="72" width="46" height="13" fill={c.detail} stroke={c.line} />
            <line x1="58" y1="126" x2="182" y2="126" stroke={c.line} strokeWidth="1.5" />
          </>
        )}
        {product.shape === "basket" && (
          <>
            <path d="M60 68h120l-13 80H73z" fill={c.main} stroke={c.line} />
            <path
              d="M62 90h116M66 112h108M69 134h102"
              stroke={c.line}
              strokeWidth="3"
              fill="none"
            />
            <path
              d="M84 68c7-22 65-22 72 0"
              stroke={c.detail}
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
            />
          </>
        )}
        {product.shape === "board" && (
          <>
            <rect x="52" y="56" width="136" height="92" rx="44" fill={c.main} stroke={c.line} />
            <circle cx="76" cy="80" r="8" fill={c.detail} stroke={c.line} />
            <path
              d="M96 84h66M92 106h80M98 128h54"
              stroke={c.line}
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
          </>
        )}
        {product.shape === "lamp" && (
          <>
            <path
              d="M74 128c4-50 23-82 46-82s42 32 46 82z"
              fill={c.main}
              stroke={c.line}
            />
            <path
              d="M92 128c3-38 14-64 28-76M148 128c-3-38-14-64-28-76"
              stroke={c.shade}
              strokeWidth="3"
              fill="none"
            />
            <rect x="117" y="128" width="6" height="20" fill={c.detail} />
            <rect x="90" y="148" width="60" height="6" fill={c.detail} />
          </>
        )}
      </svg>
    </div>
  );
}
