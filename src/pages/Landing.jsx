import Navbar from '../pages/Navbar';
import AboutPlatform from '../components/modules/AboutPlatform';
import { LandingHero } from '../components/modules/LandingPage';
import { AboutEvolve } from '../components/modules/AboutEvolve';
import { LearningInfrastructure } from '../components/modules/LearningInfrastructure';
import { InnovationEcosystem } from '../components/modules/InnovationEcosystem';
import LearningModules from '../components/modules/Learningmodule';
import StudentPathway from '../components/modules/StudentPathway';
import InfrastructurePartner from '../components/modules/InfrastructurePartner';
import RecognizedSection from '../components/modules/RecognizedSection';
import SoftwareOrchestration from '../components/modules/SoftwareOrchestration';
// import ScaleAndDeployment from '../components/modules/ScaleAndDeployment';

function LandingPage() {
    return (
        <main className="ptl-wrapper-core">
            <div className="ptl-bg-grid-mesh" />

            <Navbar />
            <LandingHero />
            <AboutEvolve />
            <LearningInfrastructure />
            <InnovationEcosystem />
            <AboutPlatform />
            <LearningModules />
            <StudentPathway />
            <InfrastructurePartner />
            <RecognizedSection />
            <SoftwareOrchestration />
            {/* <ScaleAndDeployment /> */}

        </main>
    );
}

export default LandingPage;