import { Route, Routes } from "react-router-dom";
import { IntroductionPage } from "../../../pages/introduction";
import { EquipmentPage } from "../../../pages/equipment";
import { ChemistryPage } from "../../../pages/chemistry";
import { SofasPage } from "../../../pages/sofas";
import { MattressesPage } from "../../../pages/mattresses";
import { ChairsPage } from "../../../pages/chairs";
import { CarpetsPage } from "../../../pages/carpets";
import { ArmchairsPage } from "../../../pages/armchairs";
import { HomePage } from "../../../pages/home";
import { RogozhkaPage } from "../../../pages/rogozhka";
import { ChenillePage } from "../../../pages/chenille";
import { FlockPage } from "../../../pages/flock";
import { FauxSuedePage } from "../../../pages/faux-suede";
import { MicroVelourPage } from "../../../pages/micro-velour";
import { VelourPage } from "../../../pages/velour";
import { JacquardPage } from "../../../pages/jacquard";
import { VelvetPage } from "../../../pages/velvet";
import { NaturalFabricsPage } from "../../../pages/natural-fabrics";
import { SyntheticFabricsPage } from "../../../pages/synthetic-fabrics";
import { ViscosePage } from "../../../pages/viscose";
import { BloodPage } from "../../../pages/blood";
import { UrinePage } from "../../../pages/urine";
import { InkPage } from "../../../pages/ink";
import { SlimePage } from "../../../pages/slime";
import { PaintPage } from "../../../pages/paint";
import { GumPage } from "../../../pages/gum";
import { FatStainsPage } from "../../../pages/fat-stains";
import { WaterBasedStainsPage } from "../../../pages/water-based-stains";
import { OldStainsPage } from "../../../pages/old-stains";
import { LoginPage } from "../../../pages/LoginPage/ index.ts";

import { ProtectedRoute } from "../../../shared/ui/ProtectedRoute";
import { ProtectedLayout } from "../../layouts/ProtectedLayout";

export function AppRouter() {
  return (
    <main className="mx-auto bg-amber-200 max-w-[1920px] ">
      <div className="mx-auto">
        <Routes>
          {/* -------------------------- ЛОГИН -------------------------- */}
          <Route path="/login" element={<LoginPage />} />

          {/* -------------------------- ЗАЩИЩЁННЫЕ СТРАНИЦЫ -------------------------- */}
          <Route
            element={
              <ProtectedRoute>
                <ProtectedLayout />
              </ProtectedRoute>
            }>
            <Route path="/" element={<HomePage />} />
            <Route path="/introductionPage" element={<IntroductionPage />} />

            {/* Оборудование / Химия */}
            <Route path="/equipment" element={<EquipmentPage />} />
            <Route path="/chemistry" element={<ChemistryPage />} />

            {/* Категории мебели */}
            <Route path="/sofas" element={<SofasPage />} />
            <Route path="/mattresses" element={<MattressesPage />} />
            <Route path="/chairs" element={<ChairsPage />} />
            <Route path="/armchairs" element={<ArmchairsPage />} />
            <Route path="/carpets" element={<CarpetsPage />} />

            {/* Ткани */}
            <Route path="/rogozhka" element={<RogozhkaPage />} />
            <Route path="/chenille" element={<ChenillePage />} />
            <Route path="/flock" element={<FlockPage />} />
            <Route path="/faux-suede" element={<FauxSuedePage />} />
            <Route path="/micro-velour" element={<MicroVelourPage />} />
            <Route path="/velour" element={<VelourPage />} />
            <Route path="/jacquard" element={<JacquardPage />} />
            <Route path="/velvet" element={<VelvetPage />} />
            <Route
              path="/synthetic-fabrics"
              element={<SyntheticFabricsPage />}
            />
            <Route path="/natural-fabrics" element={<NaturalFabricsPage />} />
            <Route path="/viscose" element={<ViscosePage />} />

            {/* Пятна */}
            <Route path="/urine" element={<UrinePage />} />
            <Route path="/blood" element={<BloodPage />} />
            <Route path="/ink" element={<InkPage />} />
            <Route path="/slime" element={<SlimePage />} />
            <Route path="/paint" element={<PaintPage />} />
            <Route path="/gum" element={<GumPage />} />
            <Route path="/fat-stains" element={<FatStainsPage />} />
            <Route
              path="/water-based-stains"
              element={<WaterBasedStainsPage />}
            />
            <Route path="/old-stains" element={<OldStainsPage />} />
          </Route>
        </Routes>
      </div>
    </main>
  );
}
