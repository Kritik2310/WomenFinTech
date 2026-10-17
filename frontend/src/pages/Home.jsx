import BudgetTracker from "../components/BudgetTracker";
import RecentUpdates from "../components/RecentUpdates";
import FAQCoin from "../components/FAQ";
import BeginnersGuide from "../components/BeginnersGuide";
import AIChatbot from "../components/AIChatbot";
import StartLearning from "../components/StartLearning";

const Home = () => {
    return(
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
            <BudgetTracker />
            <BeginnersGuide />
            <RecentUpdates />
            <StartLearning />
            <AIChatbot />
        </div>
    );
};

export default Home;