export default function Video({ youtubeId }) {
    return (
        <div className="bg-purple-400 border-4 border-purple-800 rounded-2xl shadow-md p-2 font-kodchasan mt-2">
            <div className="w-full h-[400px]">
                <iframe 
                    className="w-full h-full rounded-2xl"
                    src={`https://www.youtube.com/embed/${youtubeId}`}
                    title="Lec:"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            </div>
        </div>
    );
}