import { Route, Routes } from "react-router-dom";
import "./App.css";
import HomePage from "./pages/HomePage";
import AboutUsPage from "./pages/AboutUsPage";
import NavBar from "./components/NavBar";
import RegisterPage from "./pages/Register";
import LoginPage from "./pages/LoginPage";
import { createContext, useEffect, useState } from "react";
import axios from "axios";
import CreateQuestionSetPage from "./pages/QuestionSet/CreateQuestionSetPage";
import { jwtDecode } from "jwt-decode";
import ListQuestionSet from "./pages/QuestionSet/ListQuestionSetPage";
import AttemptQuizPage from "./pages/QuestionSet/AttemptQuizPage";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import QuizResults from "./pages/Admin/QuizResults";
import UserProfile from "./pages/ProfilePage";
import QuizHistory from "./pages/QuizHistory";

export interface IAuthState {
  isAuth: boolean;
  role: "guest" | "admin" | "professional";
  user?: {
    id: string;
    name: string;
    email: string;
  };
}

export interface IAuthContext extends IAuthState {
  setAuthState: React.Dispatch<React.SetStateAction<IAuthState>>;
}

export interface JWTData {
  id: string;
  role: "admin" | "professional";
  email: string;
}

export const AuthContext = createContext<IAuthContext>({
  isAuth: false,
  role: "guest",
  setAuthState: () => {},
});

function App() {
  const [authState, setAuthState] = useState<IAuthState>({
    isAuth: false,
    role: "guest",
  });

  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    if (!accessToken) {
      setIsLoading(false);
      return;
    }

    async function fetchData() {
      try {
        const response = await axios.get("http://localhost:3000/api/verify/me", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });

        const { id, role, email }: JWTData = jwtDecode(accessToken as string);

        setAuthState({
          isAuth: true,
          role,
          user: {
            id,
            name: response.data.user?.name || "",
            email,
          },
        });
      } catch (error) {
        console.error("Token validation error:", error);
        localStorage.removeItem("accessToken");
        setAuthState({
          isAuth: false,
          role: "guest",
        });
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex items-center space-x-3">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-indigo-600 border-t-transparent"></div>
          <p className="text-gray-600 text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <AuthContext.Provider
      value={{
        isAuth: authState.isAuth,
        role: authState.role,
        user: authState.user,
        setAuthState: setAuthState,
      }}
    >
      <div className="min-h-screen bg-gray-50">
        <NavBar />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutUsPage />} />
            
            {/* Guest only routes */}
            {authState.role === "guest" && (
              <>
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/login" element={<LoginPage />} />
              </>
            )}

            {/* Authenticated routes */}
            {authState.isAuth && (
              <>
                <Route path="/profile" element={<UserProfile />} />
                <Route path="/questionset/list" element={<ListQuestionSet />} />
                <Route path="/questionset/:id/attempt" element={<AttemptQuizPage />} />
                <Route path="/quiz/history" element={<QuizHistory />} />
              </>
            )}

            {/* Admin routes */}
            {authState.role === "admin" && (
              <>
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/questionset/create" element={<CreateQuestionSetPage />} />
                <Route path="/admin/questionset/:id/results" element={<QuizResults />} />
              </>
            )}

            <Route path="*" element={
              <div className="text-center">
                <h1 className="text-2xl font-bold text-gray-900 mb-4">Page Not Found</h1>
                <p className="text-gray-600">The page you're looking for doesn't exist.</p>
              </div>
            } />
          </Routes>
        </main>
      </div>
    </AuthContext.Provider>
  );
}

export default App;