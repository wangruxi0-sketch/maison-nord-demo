"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { formatPrice, getProduct } from "@/lib/products";
import { useCart } from "./CartProvider";
import { MoneyFlow } from "./MoneyFlow";
import { ProductVisual } from "./ProductVisual";

// 右侧购物车抽屉：加购后自动滑出，不打断逛店；
// 动画用 Motion 弹簧，样式沿用纯白 / 黑字 / 灰细线设计系统。
// 运费规则与购物车页一致：满 €75 免邮，否则 €6.95。
const FREE_SHIPPING_THRESHOLD = 75;
const SHIPPING_FEE = 6.95;

export function CartDrawer() {
  const {
    items,
    count,
    subtotal,
    updateQuantity,
    removeItem,
    isDrawerOpen,
    closeDrawer,
  } = useCart();
  const reduceMotion = useReducedMotion();
  const drawerRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  const shipping =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  // 打开时：锁定背景滚动、焦点进抽屉、Esc 关闭、Tab 在抽屉内循环。
  useEffect(() => {
    if (!isDrawerOpen) return;

    previouslyFocused.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeDrawer();
        return;
      }
      if (event.key !== "Tab" || !drawerRef.current) return;
      const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = originalOverflow;
      previouslyFocused.current?.focus();
    };
  }, [isDrawerOpen, closeDrawer]);

  const drawerTransition = reduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 320, damping: 32, mass: 0.9 };
  const fadeTransition = reduceMotion ? { duration: 0 } : { duration: 0.2 };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            className="cart-drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={fadeTransition}
            onClick={closeDrawer}
            aria-hidden="true"
          />
          <motion.aside
            ref={drawerRef}
            className="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
            initial={{ x: reduceMotion ? 0 : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: reduceMotion ? 0 : "100%" }}
            transition={drawerTransition}
          >
            <div className="cart-drawer-header">
              <h2 id="cart-drawer-title">
                Your bag{count > 0 ? ` (${count})` : ""}
              </h2>
              <button
                ref={closeButtonRef}
                type="button"
                className="cart-drawer-close"
                aria-label="Close cart"
                onClick={closeDrawer}
              >
                ×
              </button>
            </div>

            {items.length === 0 ? (
              <div className="cart-drawer-empty">
                <p>Your bag is empty.</p>
                <p className="cart-drawer-empty-note">
                  Add a demo product and it will show up here.
                </p>
                <Link
                  className="button button-primary"
                  href="/products"
                  onClick={closeDrawer}
                >
                  Browse products
                </Link>
              </div>
            ) : (
              <>
                <div className="cart-drawer-shipping">
                  <p role="status">
                    {remaining > 0 ? (
                      <>
                        Add <MoneyFlow value={remaining} /> more for free EU
                        shipping
                      </>
                    ) : (
                      "You have free EU shipping"
                    )}
                  </p>
                  <div
                    className="cart-drawer-progress"
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={FREE_SHIPPING_THRESHOLD}
                    aria-valuenow={Math.min(subtotal, FREE_SHIPPING_THRESHOLD)}
                    aria-label="Progress towards free shipping"
                  >
                    <motion.div
                      className="cart-drawer-progress-bar"
                      initial={false}
                      animate={{ width: `${progress}%` }}
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 120, damping: 20 }
                      }
                    />
                  </div>
                </div>

                <ul className="cart-drawer-list">
                  {items.map((item) => {
                    const product = getProduct(item.handle);
                    if (!product) return null;
                    return (
                      <li
                        className="cart-drawer-item"
                        key={`${item.handle}-${item.variant}`}
                      >
                        <ProductVisual product={product} />
                        <div className="cart-drawer-item-body">
                          <Link
                            href={`/products/${product.handle}`}
                            onClick={closeDrawer}
                          >
                            {product.name}
                          </Link>
                          <p>{item.variant}</p>
                          <p>{formatPrice(product.price)} each</p>
                          <div className="quantity-controls">
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${product.name}`}
                              onClick={() =>
                                updateQuantity(
                                  item.handle,
                                  item.variant,
                                  item.quantity - 1,
                                )
                              }
                            >
                              −
                            </button>
                            <span aria-label="Quantity">{item.quantity}</span>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${product.name}`}
                              onClick={() =>
                                updateQuantity(
                                  item.handle,
                                  item.variant,
                                  item.quantity + 1,
                                )
                              }
                            >
                              +
                            </button>
                            <button
                              type="button"
                              className="text-button"
                              onClick={() =>
                                removeItem(item.handle, item.variant)
                              }
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                        <strong>
                          <MoneyFlow value={product.price * item.quantity} />
                        </strong>
                      </li>
                    );
                  })}
                </ul>

                <div className="cart-drawer-footer">
                  <dl className="cart-drawer-summary">
                    <div>
                      <dt>Subtotal</dt>
                      <dd>
                        <MoneyFlow value={subtotal} />
                      </dd>
                    </div>
                    <div>
                      <dt>EU shipping</dt>
                      <dd>
                        {shipping === 0 ? (
                          "Free"
                        ) : (
                          <MoneyFlow value={shipping} />
                        )}
                      </dd>
                    </div>
                    <div className="summary-total">
                      <dt>Total</dt>
                      <dd>
                        <MoneyFlow value={subtotal + shipping} />
                      </dd>
                    </div>
                  </dl>
                  <p className="cart-drawer-note">
                    VAT included. Demo checkout only, no real payment is taken.
                  </p>
                  <Link
                    className="button button-primary button-block"
                    href="/checkout"
                    onClick={closeDrawer}
                  >
                    Checkout
                  </Link>
                  <button
                    type="button"
                    className="button button-secondary button-block"
                    onClick={closeDrawer}
                  >
                    Continue shopping
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
