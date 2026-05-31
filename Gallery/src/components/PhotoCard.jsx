function PhotoCard({
    photo,
    favourites,
    toggleFavourite,
}) {

    const isFavourite =
        favourites.some(
            (item) => item.id === photo.id
        );

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">

            <img
                src={photo.download_url}
                alt={photo.author}
                className="w-full h-60 object-cover"
            />

            <div className="p-4 flex justify-between items-center">

                <p className="font-medium">
                    {photo.author}
                </p>

                <button
                    onClick={() =>
                        toggleFavourite(photo)
                    }
                    className="text-2xl"
                >
                    {isFavourite ? "❤️" : "🤍"}
                </button>

            </div>

        </div>
    );
}

export default PhotoCard;