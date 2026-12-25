import type { Metadata } from "next";
import { CheckoutForm } from "@/components/CheckoutForm";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Practice guest checkout for the Maison Nord learning demo.",
};

export default function CheckoutPage() {
  return <CheckoutForm />;
}
