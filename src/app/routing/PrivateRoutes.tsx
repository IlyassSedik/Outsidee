import { Route, Routes, Navigate } from "react-router-dom";
import { MasterLayout } from "../../_metronic/layout/MasterLayout";
import { HomePage } from "@/app/pages/home/HomePage";
import { AccostagePage } from "@/app/pages/accostage/AccostagePage";
import { RunDetailleePage } from "@/app/pages/budget/RunDetailleePage";
import { BuildDetailleePage } from "@/app/pages/budget/BuildDetailleePage";
import { EnablePage } from "@/app/pages/budget/EnablePage";

const PrivateRoutes = () => {
  return (
    <Routes>
      <Route element={<MasterLayout />}>
        <Route path="auth/*" element={<Navigate to="/home" />} />
        {/* Pages */}
        <Route path="home" element={<HomePage />} />
        <Route path="accostage" element={<AccostagePage />} />
        {/* Budget */}
        <Route path="budget/run-detaillee" element={<RunDetailleePage />} />
        <Route path="budget/build-detaillee" element={<BuildDetailleePage />} />
        <Route path="budget/enable" element={<EnablePage />} />
        {/* Page Not Found */}
        <Route path="*" element={<Navigate to="/error/404" />} />
      </Route>
    </Routes>
  );
};

export { PrivateRoutes };
