import type { Metadata } from "next";
import { Button } from "../../src/components/ui/Button";
import { Reveal } from "../../src/components/Reveal";

const PAYFORM_URL = "https://melnikova-sites.payform.ru/";

export const metadata: Metadata = {
  title: "Оплата — Анастасия Мельникова",
  description: "Безопасная онлайн-оплата услуг Анастасии Мельниковой через защищённую платёжную форму."
};

export default function PaymentPage() {
  return (
    <div className="py-10 sm:py-14">
      <Reveal>
        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Оплата</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-text/80">
          Вы можете оплатить услуги онлайн через безопасную платежную форму
        </p>
      </Reveal>

      <div className="mt-8">
        <Button href={PAYFORM_URL} variant="primary" className="min-h-[48px] px-6 text-base" target="_blank" rel="noopener noreferrer">
          Перейти к оплате
        </Button>
      </div>
    </div>
  );
}
