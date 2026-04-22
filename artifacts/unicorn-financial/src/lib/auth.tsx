import { createContext, useContext, useEffect, useState } from "react";
import { setAuthTokenGetter } from "@workspace/api-client-react";

interface AdminAuthContextType {
  adminToken: string | null;
  setAdminToken: (token: string | null) => void;
  isAdminAuthenticated: boolean;
}

interface UserAuthContextType {
  userToken: string | null;
  user: { id: number; name: string; email: string; phone: string; role: string } | null;
  setUserAuth: (token: string | null, user: UserAuthContextType["user"]) => void;
  isUserAuthenticated: boolean;
  clearUserAuth: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);
const UserAuthContext = createContext<UserAuthContextType | undefined>(undefined);

function loadUserData(): UserAuthContextType["user"] {
  try {
    const raw = localStorage.getItem("unicorn_user_data");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [adminToken, setAdminTokenState] = useState<string | null>(() => localStorage.getItem("unicorn_admin_token"));
  const [userToken, setUserTokenState] = useState<string | null>(() => localStorage.getItem("unicorn_user_token"));
  const [user, setUserState] = useState<UserAuthContextType["user"]>(() => loadUserData());

  const setAdminToken = (newToken: string | null) => {
    if (newToken) {
      localStorage.setItem("unicorn_admin_token", newToken);
    } else {
      localStorage.removeItem("unicorn_admin_token");
    }
    setAdminTokenState(newToken);
  };

  const setUserAuth = (token: string | null, userData: UserAuthContextType["user"]) => {
    if (token && userData) {
      localStorage.setItem("unicorn_user_token", token);
      localStorage.setItem("unicorn_user_data", JSON.stringify(userData));
    } else {
      localStorage.removeItem("unicorn_user_token");
      localStorage.removeItem("unicorn_user_data");
    }
    setUserTokenState(token);
    setUserState(userData);
  };

  const clearUserAuth = () => setUserAuth(null, null);

  useEffect(() => {
    setAuthTokenGetter(() => localStorage.getItem("unicorn_admin_token"));
  }, []);

  return (
    <AdminAuthContext.Provider value={{ adminToken, setAdminToken, isAdminAuthenticated: !!adminToken }}>
      <UserAuthContext.Provider value={{ userToken, user, setUserAuth, isUserAuthenticated: !!userToken, clearUserAuth }}>
        {children}
      </UserAuthContext.Provider>
    </AdminAuthContext.Provider>
  );
}

export function useAuth() {
  const adminCtx = useContext(AdminAuthContext);
  if (!adminCtx) throw new Error("useAuth must be used within AuthProvider");
  return {
    token: adminCtx.adminToken,
    setToken: adminCtx.setAdminToken,
    isAuthenticated: adminCtx.isAdminAuthenticated,
  };
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error("useAdminAuth must be used within AuthProvider");
  return ctx;
}

export function useUserAuth() {
  const ctx = useContext(UserAuthContext);
  if (!ctx) throw new Error("useUserAuth must be used within AuthProvider");
  return ctx;
}
