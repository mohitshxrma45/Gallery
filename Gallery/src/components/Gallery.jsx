import useFetchPhotos from "../hooks/Usefetchphotos.jsx";
import PhotoCard from "./PhotoCard";
import { useState, useCallback, useMemo, useReducer, useEffect } from "react";
import { FavouritesReducer } from "../reducers/FavouritesReducer.jsx.jsx";

function Gallery() {

    const { photos, loading, error } = useFetchPhotos();
    const [search, setSearch] = useState("");

    const handleSearch = useCallback((e) => {
        setSearch(e.target.value);
    }, []);




    const filteredPhotos = useMemo(() => {
        return photos.filter((photo) =>
            photo.author
                .toLowerCase()
                .includes(search.toLowerCase())
        );
    }, [photos, search]);



    const [favourites, dispatch] = useReducer(FavouritesReducer, [],
        () => {
            const saved = localStorage.getItem("favourites");
            return saved ? JSON.parse(saved) : [];
        }
    );



    useEffect(() => {
        localStorage.setItem(
            "favourites",
            JSON.stringify(favourites)
        );
    }, [favourites]);



    const toggleFavourite = (photo) => {
        dispatch({
            type: "TOGGLE_FAVOURITE",
            payload: photo,
        });
    };


    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }


    if (error) {
        return (
            <h1 className="text-center text-red-500 mt-10">
                {error}
            </h1>
        );
    }

    return (
        <div className="p-6">

            <h1 className="text-3xl font-bold text-purple-500 text-center mb-8">
                OUR GALLERY
            </h1>

            <div className="mb-6">
                <input
                    type="text"
                    placeholder="Search by author..."
                    value={search}
                    onChange={handleSearch}
                    className=" w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 " />
            </div>

            {
                filteredPhotos.length === 0 ? (
                    <h2 className="text-center text-xl mt-10">
                        No photos found
                    </h2>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {filteredPhotos.map((photo) => (
                            <PhotoCard
                                key={photo.id}
                                photo={photo}
                                favourites={favourites}
                                toggleFavourite={toggleFavourite}
                            />
                        ))}
                    </div>
                )
            }

        </div>
    );
}

export default Gallery;