import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Download, Search, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { stickers } from "@/data/stickers";
import logo from "@/assets/adesivos-logo.svg";

export default function Stickers() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Todos");

  useEffect(() => {
    if (sessionStorage.getItem("adesivos_access") !== "true") {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  const categories = ["Todos", ...Array.from(new Set(stickers.map((s) => s.category)))];

  const filtered = stickers.filter((s) => {
    const matchesSearch =
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "Todos" || s.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleLogout = () => {
    sessionStorage.removeItem("adesivos_access");
    navigate("/");
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border px-4 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <img src={logo} alt="Adesivos da Beleza" className="h-10 w-auto" />
          <Button variant="ghost" size="sm" onClick={handleLogout} className="text-muted-foreground">
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Sair</span>
          </Button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-6">
        {/* Hero */}
        <div className="text-center space-y-2 animate-fade-in">
          <h1 className="text-3xl font-display font-bold text-foreground">
            Seus Adesivos ✨
          </h1>
          <p className="text-muted-foreground">
            Baixe e use nos seus stories e posts do Instagram
          </p>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Buscar adesivos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Category filters */}
        <div className="flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md"
                  : "bg-muted text-muted-foreground hover:bg-accent"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            Nenhum adesivo encontrado.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 animate-slide-up">
            {filtered.map((sticker) => (
              <Card
                key={sticker.id}
                className="overflow-hidden group hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-square overflow-hidden bg-muted">
                  <img
                    src={sticker.imageUrl}
                    alt={sticker.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                </div>
                <CardContent className="p-3 space-y-2">
                  <Badge variant="secondary" className="text-xs">
                    {sticker.category}
                  </Badge>
                  <h3 className="font-semibold text-sm leading-tight">{sticker.title}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2">{sticker.description}</p>
                  <Button
                    variant="gradient"
                    size="sm"
                    className="w-full mt-1"
                    onClick={() => window.open(sticker.downloadUrl, "_blank")}
                  >
                    <Download className="w-3 h-3" />
                    Baixar
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      <footer className="text-center py-8 text-xs text-muted-foreground">
        💜 Feito com carinho para profissionais da beleza
      </footer>
    </div>
  );
}
