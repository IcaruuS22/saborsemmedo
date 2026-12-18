import { Check, LockKeyhole, Sparkles, X } from "lucide-react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import productMockup from "@/assets/hero-product.webp";
import recipePreview from "@/assets/showcase-1.webp";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";

const basicPrice = "R$ 9,90";
const premiumPrice = "R$ 19,90";
const upgradePrice = "R$ 14,90";
const basicCheckout = "https://ggcheckout.app/checkout/v5/GYkV2uWpDriNrFqixeEWLd";
const premiumCheckout = "https://ggcheckout.app/checkout/v5/oBEkDivCxpNGQpn684XMvu";
const upgradeCheckout = "https://ggcheckout.app/checkout/v5/t7fFK3dR5T6tlSOQjenBKg";

const basicFeatures = [
  "Receituário digital com 200 receitas",
  "Receitas sem açúcar, glúten e laticínios",
];

const premiumFeatures = [
  "Tudo do plano Básico",
  "Guia visual para ler rótulos",
  "Guia de substituições inteligentes",
  "Plano de alimentação de 7 dias",
  "Receituário de Desejos Sem Culpa",
  "Mini receituário de pães e pizzas",
  "Receitas de molhos e patês",
];

const actionClass = "h-auto min-h-12 w-full whitespace-normal rounded-xl px-4 py-3.5 text-center font-heading text-sm font-bold";

const CheckoutButton = ({ href, children, secondary = false }: {
  href: string;
  children: string;
  secondary?: boolean;
}) => {
  const variant = secondary ? "outline" : "default";

  return (
    <Button asChild variant={variant} className={actionClass}>
      <a href={href}>{children}</a>
    </Button>
  );
};

const BasicOffer = () => (
  <Dialog>
    <DialogTrigger asChild>
      <Button type="button" variant="outline" className={actionClass}>
        Quero o Básico
      </Button>
    </DialogTrigger>
    <DialogPortal>
      <DialogOverlay className="bg-emerald-950/75" />
      <DialogPrimitive.Content className="fixed left-1/2 top-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl bg-card p-5 text-center text-foreground shadow-2xl sm:p-8">
        <DialogClose aria-label="Fechar oferta" className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-muted hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <X className="size-4" aria-hidden="true" />
        </DialogClose>
        <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
          <Sparkles className="size-3.5" aria-hidden="true" />
          Oferta especial
        </div>
        <DialogTitle className="text-xl font-black leading-tight sm:text-2xl">
          Leve o Premium com os 6 bônus por só R$ 5,00 a mais
        </DialogTitle>
        <DialogDescription className="mt-2">
          Inclua os guias e receituários extras por {upgradePrice} no total.
        </DialogDescription>
        <div className="my-5 grid grid-cols-2 gap-2 sm:gap-3">
          <div className="rounded-xl bg-muted px-2 py-3">
            <p className="text-xs font-bold">Básico</p>
            <p className="my-1 font-heading text-xl font-black">{basicPrice}</p>
            <p className="text-xs text-muted-foreground">200 receitas</p>
          </div>
          <div className="rounded-xl bg-accent px-2 py-3 text-accent-foreground">
            <p className="text-xs font-bold">Premium com desconto</p>
            <p className="my-1 font-heading text-xl font-black">{upgradePrice}</p>
            <p className="text-xs">200 receitas + 6 bônus</p>
          </div>
        </div>
        <div className="grid gap-2">
          <CheckoutButton href={upgradeCheckout}>{`Quero o Premium por ${upgradePrice}`}</CheckoutButton>
          <CheckoutButton href={basicCheckout} secondary>{`Continuar com o Básico por ${basicPrice}`}</CheckoutButton>
        </div>
      </DialogPrimitive.Content>
    </DialogPortal>
  </Dialog>
);

export const PriceBox = () => (
  <div className="mx-auto grid max-w-4xl items-start gap-5 text-left md:grid-cols-2">
    <article className="flex flex-col rounded-2xl border bg-card p-5 text-card-foreground shadow-xl sm:p-7">
      <h3 className="font-heading text-xl font-black">Sabor Sem Medo – Básico</h3>
      <img src={recipePreview} alt="Exemplo de receita do Sabor Sem Medo" className="my-4 h-36 w-full rounded-xl object-cover" loading="lazy" />
      <ul className="space-y-2.5 text-sm">
        {basicFeatures.map((feature) => (
          <li key={feature} className="flex items-start gap-2">
            <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-6">
        <p className="font-heading text-4xl font-black">{basicPrice}</p>
        <p className="mb-4 mt-1 text-sm text-muted-foreground">Pagamento único</p>
        <BasicOffer />
      </div>
    </article>
    <article className="flex flex-col rounded-2xl border-2 border-success bg-card p-5 text-card-foreground shadow-xl sm:p-7">
      <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-primary">
        <Sparkles className="size-4" aria-hidden="true" /> Inclui 6 bônus
      </p>
      <h3 className="font-heading text-xl font-black">Sabor Sem Medo – Premium</h3>
      <img src={productMockup} alt="Receituário Sabor Sem Medo e seus bônus" className="mx-auto my-4 h-36 w-full object-contain" loading="lazy" />
      <ul className="space-y-2.5 text-sm">
        {premiumFeatures.map((feature) => (
          <li key={feature} className="flex items-start gap-2">
            <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-6">
        <p className="font-heading text-4xl font-black text-primary">{premiumPrice}</p>
        <p className="mb-4 mt-1 text-sm text-muted-foreground">Pagamento único</p>
        <CheckoutButton href={premiumCheckout}>Quero o Premium</CheckoutButton>
      </div>
    </article>
    <p className="flex items-center justify-center gap-2 text-center text-xs text-hero-foreground md:col-span-2">
      <LockKeyhole className="size-3.5 shrink-0" aria-hidden="true" />
      Compra segura · Acesso imediato · Garantia de 7 dias
    </p>
  </div>
);
