import { BrowserRouter } from "react-router-dom";
import Navbar from "./component/layout/Navbar";
import Container from "./component/layout/Container";
import AppRouter from "./router/AppRouter";
import { useAuthStore } from "./store/authStore";
import { useFavoriteStore } from "./store/favoriteStore";
import { useEffect } from "react";
import { favoriteApi } from "./api/favoriteApi";
import GlobalLoading from "./component/common/GlobalLoading";

export default function App() {

    const token = useAuthStore(s => s.token);
    const setFavorites = useFavoriteStore(s => s.setFavorites);

    useEffect(() => {
        if(!token) return;
        favoriteApi.list()
          .then(res => {
            const ids = res.data.map((m:any) => m.id);
            setFavorites(ids);
          });
    }, [token]);

    return (
      <BrowserRouter>
          <GlobalLoading/>
          <div className="bg-gray-900 min-h-screen text-white">
              <Navbar />
              <Container>
                <AppRouter />
              </Container>
          </div>
      </BrowserRouter>
    );
}