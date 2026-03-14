import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AccessCheck from "./pages/AccessCheck";
import Stickers from "./pages/Stickers";
import OrderBump from "./pages/OrderBump";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AccessCheck />} />
        <Route path="/adesivos" element={<Stickers />} />
        <Route path="/oferta-marqueai" element={<OrderBump />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;
