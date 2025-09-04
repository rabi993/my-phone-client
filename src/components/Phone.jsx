import { useLoaderData } from "react-router-dom";


const Phone = () => {
    const phone = useLoaderData();


    return (
        <div>
            <h2>This is phone: {phone.id} {phone.name}</h2>
            <img src={phone.image} alt="" />
        </div>
    );
};

export default Phone;