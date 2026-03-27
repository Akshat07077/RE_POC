import { Suspense } from "react";
import PropertiesClient from "./properties-client";

export const metadata = {
  title: "Properties — Manglam Property Jaipur",
  description: "Browse our exclusive collection of luxury homes, apartments, and estates across Jaipur & Rajasthan.",
};

export default function Page() {
  return (
    <Suspense>
      <PropertiesClient />
    </Suspense>
  );
}
