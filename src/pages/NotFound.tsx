import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center px-4">
      <h1 className="text-6xl font-display font-bold text-primary">404</h1>
      <p className="text-muted-foreground">Página não encontrada.</p>
      <Button variant="gradient" onClick={() => navigate("/")}>
        Voltar ao início
      </Button>
    </div>
  );
}
