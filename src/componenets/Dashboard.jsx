import React from "react";
import { useNavigate } from "react-router-dom";
import Nav from "./Nav";
import Screen from "./Screen";
import { Siren } from "lucide-react";

export default function Dashboard() {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [detail, setDetail] = React.useState(null);
  // try to get react-router navigate; fallback to window.history
  let navigateFn;
  try {
    const useNav = useNavigate();
    navigateFn = (path) => useNav(path);
  } catch (e) {
    navigateFn = (path) => {
      // allow both path strings and { name: '...', params: {...} } if someone passes that
      if (typeof path === "string") {
        window.location.href = path;
      } else if (path && path.name) {
        // fallback: try simple mapping to URL
        window.location.href = path.name;
      }
    };
  }

  // Provide a navigation-like object for components expecting `navigation.navigate(...)`
  const navigation = {
    navigate: navigateFn,
    goBack: () => window.history.back(),
    // you can add more helpers if needed (replace, push, etc.)
  };

  return (
    <div className="min-h-screen bg-white overflow-y-auto">
      {/* Entry point for the urgent-request broadcast feature */}
      <div className="px-4 sm:px-6 pt-4">
        <button
          onClick={() => navigation.navigate("/MedicalOwner/urgent-request")}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 hover:brightness-105 text-white font-semibold py-3 rounded-xl shadow-sm transition"
        >
          <Siren className="w-4 h-4" />
          Need Medicine Urgently?
        </button>
      </div>
      {/* Nav and Screen are expected to be React components (web). 
          They will receive a `navigation` prop similar to React Native. */}
      <Nav onOpenStockist={setDetail} navigation={navigation} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      {/* Admin Panel button: belt-and-braces fallback for any admin user
          landing on /dashboard instead of /adminpanel (LOGIC_REFERENCE.md §1). */}
      {(() => {
        try {
          const userStr = localStorage.getItem("user");
          if (!userStr) return null;
          const user = JSON.parse(userStr);
          if (user && user.role === "admin") {
            return (
              <div className="p-6">
                <button
                  onClick={() => {
                    try {
                      navigation && navigation.navigate
                        ? navigation.navigate("/adminpanel")
                        : (window.location.href = "/adminpanel");
                    } catch (e) {
                      window.location.href = "/adminpanel";
                    }
                  }}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-4 py-2 rounded"
                >
                  Admin Panel
                </button>
              </div>
            );
          }
        } catch (e) {
          return null;
        }
        return null;
      })()}
      <Screen detail={detail} setDetail={setDetail} navigation={navigation} searching={Boolean(searchQuery.trim())} />
    </div>
  );
}
