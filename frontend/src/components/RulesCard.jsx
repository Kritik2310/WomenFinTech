import FlipCard from "./ui/FlipCard";

export default function RulesCard() {
  
  return (
    <div>
        <h1 className="text-3xl text-center text-blue-950 mt-2 font-extrabold">Rules to be Followed:</h1>
        <div className="flex justify-center gap-6 mt-10">
            <FlipCard
                frontTitle={<span className="text-outline font-bold">Rule #1</span>}
                backTitle="Bring only good vibes!"
                backContent="The pulse of our community depends on your genuine intent to collaborate and help. Bring that dose of positivity!"
                bgColor="bg-pink-200"
            />
            <FlipCard
                frontTitle={<span className="text-outline font-bold">Rule #2</span>}
                backTitle="No Spamming!"
                backContent="Let's keep our community clean and focused. No promotions or spam allowed."
                bgColor="bg-blue-100"
            />
            <FlipCard
                frontTitle={<span className="text-outline font-bold">Rule #3</span>}
                backTitle="Speak your mind!"
                backContent="This is a safe space that's free of bias, conflict and criticism."
                bgColor="bg-yellow-200"
            />
        </div>
    </div>
  );
}