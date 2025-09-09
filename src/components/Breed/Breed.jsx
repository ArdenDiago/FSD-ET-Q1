import axios from "axios";
import { useEffect, useState } from "react";
import Card from "../Card/Card";

export default function Breed() {
    const [dogBreed, setDogBreed] = useState([]);
    const [status, setStatus] = useState(false);

    useEffect(() => {
        getData();
    }, []);

    async function getData() {
        try {
            const endpoint = 'https://dogapi.dog/api/v2/breeds';
            const res = await axios.get(endpoint);
            console.log(res.data.data);
            setDogBreed(() => res.data.data);
            setStatus(!status);
        } catch (err) {
            console.error(err);
        }
    }

    return (
        <>
            <section className="bg-white border-gray-200 dark:bg-gray-900">
                {console.log(status)}
                <h1 className="text-white text-bold justify-center">OUR BREEDS</h1>
                {
                    status ?
                        <div className="flex gap-6 p-6 flex-wrap">
                            {dogBreed.map((dog) => {
                                { console.log(dog) }
                                return <Card title={dog.attributes.name} description={dog.attributes.description} others={dog.attributes} />
                            })}
                        </div>
                        :
                        <h1>Loading</h1>
                }
            </section>
        </>
    );
}