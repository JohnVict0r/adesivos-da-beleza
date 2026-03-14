import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Sparkles, ArrowRight, Clock, Users, TrendingUp, Shield, Zap, Star, ChevronDown } from "lucide-react";

const OFFER_URL = "https://app.marqueai.com.br/teste-gratis?seller=bruno-luis";

const benefits = [
  "14 dias grátis para testar",
  "Assinatura mensal sem compromisso",
  "Suporte prioritário 24/7",
  "Atualizações automáticas gratuitas",
  "Treinamento exclusivo incluso",
  "Cancele quando quiser",
];

const stats = [
  { icon: Users, value: "5.000+", label: "Usuários Ativos", color: "text-purple-600" },
  { icon: TrendingUp, value: "300%", label: "Aumento Médio", color: "text-blue-600" },
  { icon: Star, value: "4.9/5", label: "Avaliação", color: "text-yellow-500" },
];

const OrderBump = () => {
  const [timeLeft, setTimeLeft] = useState(15 * 60);
  const [offerExpired, setOfferExpired] = useState(false);
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    if (timeLeft <= 0) { setOfferExpired(true); return; }
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) { setOfferExpired(true); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  useEffect(() => {
    const onScroll = () => setShowSticky(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50">
      {showSticky && !offerExpired && (
        <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/95 backdrop-blur-md border-t-2 border-pink-200 p-3 shadow-[0_-4px_20px_rgba(0,0,0,0.12)]">
          <Button
            onClick={() => window.location.href = OFFER_URL}
            size="lg"
            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white text-sm py-5 shadow-lg animate-pulse font-bold rounded-xl"
          >
            🔥 COMEÇAR 14 DIAS GRÁTIS
            <ArrowRight className="w-4 h-4 ml-1 flex-shrink-0" />
          </Button>
          <p className="text-center text-xs text-gray-500 mt-1">
            ⏰ Expira em {formatTime(timeLeft)} • Cancele quando quiser
          </p>
        </div>
      )}

      <div className="max-w-3xl mx-auto py-8 px-4 pb-32 md:pb-8">
        <div className="text-center mb-6">
          <Badge className="mb-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 text-sm">
            <Sparkles className="w-4 h-4 mr-2 inline" />
            Oferta Exclusiva Por Tempo Limitado
          </Badge>
          <h1 className="text-2xl md:text-5xl font-extrabold text-gray-900 mb-3 leading-tight px-2">
            Reduza <span className="text-red-500">80% das faltas</span> e aumente seu faturamento com o{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">MarqueAI</span>
          </h1>
          <p className="text-lg text-gray-600 mb-5">O sistema que agenda, lembra e cobra automaticamente pelos seus clientes</p>

          {!offerExpired ? (
            <div className="inline-flex items-center gap-2 bg-red-50 border-2 border-red-300 rounded-xl px-5 py-3 animate-pulse">
              <Clock className="w-5 h-5 text-red-600" />
              <span className="text-red-700 font-semibold text-sm">
                Oferta expira em: <span className="text-2xl font-black">{formatTime(timeLeft)}</span>
              </span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 bg-gray-100 border-2 border-gray-300 rounded-xl px-5 py-3">
              <Clock className="w-5 h-5 text-gray-500" />
              <span className="text-gray-600 font-semibold">Oferta Expirada</span>
            </div>
          )}
        </div>

        <Card className="mb-6 overflow-hidden shadow-2xl border-2 border-pink-100 rounded-2xl">
          <CardContent className="p-0">
            <div className="relative aspect-video bg-gray-900">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/k8mtlmijhCE?modestbranding=1&rel=0&showinfo=0&controls=1&fs=1&iv_load_policy=3"
                title="Oferta MarqueAI"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                frameBorder="0"
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-center mb-4 md:hidden">
          <ChevronDown className="w-6 h-6 text-pink-400 animate-bounce" />
        </div>

        {!offerExpired && (
          <div className="mb-8">
            <Button
              onClick={() => window.location.href = OFFER_URL}
              size="lg"
              className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white text-lg md:text-xl py-7 shadow-xl font-bold rounded-2xl"
            >
              <Sparkles className="w-5 h-5 mr-1 flex-shrink-0" />
              COMEÇAR 14 DIAS GRÁTIS
              <ArrowRight className="w-5 h-5 ml-1 flex-shrink-0" />
            </Button>
            <p className="text-center text-sm text-gray-500 mt-2">
              ⚡ Acesso imediato • 🔒 Sem cartão de crédito • ❌ Cancele quando quiser
            </p>
          </div>
        )}

        <div className="grid grid-cols-3 gap-3 mb-6 p-4 bg-white rounded-2xl shadow-sm border border-pink-100">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <stat.icon className={`w-7 h-7 ${stat.color} mx-auto mb-1`} />
              <p className="text-xl md:text-2xl font-black text-gray-900">{stat.value}</p>
              <p className="text-xs text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        <Card className="mb-6 shadow-lg border-2 border-pink-100 rounded-2xl">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-500" />O que você recebe:
            </h2>
            <div className="grid md:grid-cols-2 gap-3">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3 bg-green-50 rounded-xl p-3">
                  <div className="bg-green-500 rounded-full p-1 flex-shrink-0">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-gray-800 font-medium text-sm">{benefit}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6 shadow-2xl border-2 border-pink-300 rounded-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white text-center py-3 px-4">
            <p className="font-bold text-sm">🔥 OFERTA RELÂMPAGO — APROVEITE AGORA</p>
          </div>
          <CardContent className="p-6 text-center">
            <p className="text-gray-600 mb-1 text-sm">Comece agora com</p>
            <p className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600 mb-2">
              14 DIAS GRÁTIS
            </p>
            <p className="text-gray-500 text-sm mb-2">Depois, apenas</p>
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
                R$ 27
              </span>
              <span className="text-xl text-gray-500">/mês</span>
            </div>
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="text-gray-400 line-through text-lg">R$ 97/mês</span>
              <Badge className="bg-green-600 text-white font-bold">-72% OFF</Badge>
            </div>
            <p className="text-sm text-gray-500 mb-4">💳 Menos de R$ 1 por dia</p>

            <div className="flex items-center justify-center gap-3 p-4 bg-green-50 border border-green-200 rounded-xl mb-5">
              <Shield className="w-8 h-8 text-green-600 flex-shrink-0" />
              <div className="text-left">
                <p className="font-bold text-green-900 text-sm">Garantia Total</p>
                <p className="text-xs text-green-700">14 dias grátis. Não gostou? Cancele sem pagar nada!</p>
              </div>
            </div>

            {offerExpired ? (
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-center">
                <Clock className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <h3 className="text-xl font-bold text-gray-700 mb-1">Tempo Esgotado!</h3>
                <p className="text-gray-500 text-sm">Esta oferta especial expirou.</p>
              </div>
            ) : (
              <Button
                onClick={() => window.location.href = OFFER_URL}
                size="lg"
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white text-lg md:text-xl py-8 shadow-xl font-bold rounded-2xl"
              >
                <Sparkles className="w-6 h-6 mr-2" />
                SIM! QUERO GARANTIR AGORA
                <ArrowRight className="w-6 h-6 ml-2" />
              </Button>
            )}
          </CardContent>
        </Card>

        <div className="text-center">
          <div className="flex items-center justify-center gap-5 mb-3 flex-wrap">
            <div className="flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-green-600" />
              <span className="text-xs text-gray-600 font-medium">Pagamento Seguro</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-green-600" />
              <span className="text-xs text-gray-600 font-medium">14 Dias Grátis</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-yellow-500" />
              <span className="text-xs text-gray-600 font-medium">Acesso Imediato</span>
            </div>
          </div>
          <p className="text-xs text-gray-400">+5.000 empreendedores já confiam no MarqueAI</p>
        </div>
      </div>
    </div>
  );
};

export default OrderBump;
