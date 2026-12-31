"use client";

import NumberFlow from "@number-flow/react";

// 滚动金额显示：只换显示方式，金额计算在调用处完成，一行不动。
// 格式与 lib/products.ts 的 formatPrice 一致：en-IE / EUR（如 €24.00）。
// NumberFlow 自带 respectMotionPreference（默认开启，系统减弱动态时不滚动），
// 并通过 internals 设置 role="img" + aria-label 为格式化后的静态金额，
// 读屏念的是最终金额，不会念滚动中间值。
export function MoneyFlow({ value }: { value: number }) {
  return (
    <NumberFlow
      value={value}
      locales="en-IE"
      format={{ style: "currency", currency: "EUR" }}
    />
  );
}
