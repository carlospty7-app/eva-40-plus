export type Oferta = "pagado" | "gratis" | "mes";

const CLAVE = "eva:oferta";

/** Días de prueba de cada oferta: "pagado" = $1 por 7 días, "gratis" = 7 días sin cobro,
 * "mes" = 30 días sin cobro (acceso de 1 mes que ofrece Maru). */
export const DIAS_PRUEBA: Record<Oferta, number> = { pagado: 7, gratis: 7, mes: 30 };

/** Texto corto de la prueba: "7 días" o "30 días". */
export function textoDiasPrueba(oferta: Oferta): string {
  return `${DIAS_PRUEBA[oferta]} días`;
}

/** Cualquier valor desconocido cae en la oferta por defecto ($1). */
export function normalizarOferta(valor: unknown): Oferta {
  return valor === "gratis" || valor === "mes" ? valor : "pagado";
}

/** Qué oferta aplica a quien está navegando: la que venga en la URL (`?oferta=gratis|mes|pagado`)
 * manda y se recuerda en el navegador (así sobrevive landing → onboarding → paywall); sin
 * parámetro, la última recordada; por defecto, la de $1. Solo se llama desde el navegador. */
export function leerOferta(): Oferta {
  try {
    const enUrl = new URLSearchParams(window.location.search).get("oferta");
    if (enUrl === "gratis" || enUrl === "pagado" || enUrl === "mes") {
      localStorage.setItem(CLAVE, enUrl);
      return enUrl;
    }
    return normalizarOferta(localStorage.getItem(CLAVE));
  } catch {
    return "pagado";
  }
}
