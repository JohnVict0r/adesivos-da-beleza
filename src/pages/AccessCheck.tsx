import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";
import logo from "@/assets/adesivos-logo.svg";

function formatCPF(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length <= 9) return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}

export default function AccessCheck() {
  const [cpf, setCpf] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const digits = cpf.replace(/\D/g, "");
  const isValid = digits.length === 11;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        "https://app.marqueai.com.br/api/beauty-calculator/check-access",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ document: digits }),
        }
      );

      const data = await res.json();

      if (data.has_access) {
        sessionStorage.setItem("adesivos_access", "true");
        navigate("/adesivos");
      } else {
        setError("Você não possui acesso aos Adesivos da Beleza.");
      }
    } catch {
      setError("Erro ao verificar acesso. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-sm space-y-8 animate-fade-in">
        <div className="flex justify-center">
          <img src={logo} alt="Adesivos da Beleza" className="h-24 w-auto" />
        </div>

        <div className="text-center space-y-2">
          <h1 className="text-2xl font-display font-bold text-foreground">
            Acesse os Adesivos
          </h1>
          <p className="text-sm text-muted-foreground">
            Informe seu CPF para verificar seu acesso
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            placeholder="000.000.000-00"
            value={cpf}
            onChange={(e) => setCpf(formatCPF(e.target.value))}
            className="text-center text-lg tracking-wider h-12"
            inputMode="numeric"
            autoFocus
          />

          {error && (
            <p className="text-sm text-destructive text-center animate-fade-in">{error}</p>
          )}

          <Button
            type="submit"
            variant="gradient"
            size="lg"
            className="w-full"
            disabled={!isValid || loading}
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Verificando...
              </>
            ) : (
              "Entrar"
            )}
          </Button>
        </form>

        <div className="relative flex items-center gap-3">
          <div className="flex-1 border-t border-border" />
          <span className="text-xs text-muted-foreground">ou</span>
          <div className="flex-1 border-t border-border" />
        </div>

        <div className="space-y-2 text-center">
          <p className="text-sm text-muted-foreground">Ainda não tem acesso?</p>
          <Button
            variant="outline"
            size="lg"
            className="w-full"
            onClick={() => window.open("https://pay.kiwify.com.br/cuQgITk", "_blank")}
          >
            Quero me cadastrar
          </Button>
        </div>

        <p className="text-xs text-muted-foreground text-center">
          💜 Feito com carinho para profissionais da beleza
        </p>
      </div>
    </div>
  );
}
