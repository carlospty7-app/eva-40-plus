"use client";

import { useEffect, useState, type ReactNode } from "react";
import { leerOferta, type Oferta } from "@/lib/oferta";

/** Hook: la oferta vigente ("pagado" = $1 por 7 días, "gratis" = 7 días sin cobro, "mes" = 30 días sin cobro). */
export function useOferta(): Oferta {
  const [oferta, setOferta] = useState<Oferta>("pagado");
  useEffect(() => {
    setOferta(leerOferta());
  }, []);
  return oferta;
}

/** Muestra un texto u otro según la oferta — permite que secciones estáticas de la landing digan la
 * verdad de cada variante sin volverse páginas separadas. */
export function SegunOferta({ pagado, gratis, mes }: { pagado: ReactNode; gratis: ReactNode; mes: ReactNode }) {
  const oferta = useOferta();
  return <>{oferta === "mes" ? mes : oferta === "gratis" ? gratis : pagado}</>;
}
