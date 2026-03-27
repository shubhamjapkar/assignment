import {useEffect, useState} from "react";

function getToken() {
    // try {
    //     const auth = await fetch(`http://${google_key}`).then((e)=> e.json())
    //     return auth
    // } else {
    //     throw Error("something is wrong")
    // }
}


export default function auth() {
    const [token, setToken] = useState();

    // useEffect(() => {
    //     const tokenId = cookies.get("auth")
    //
    //     if (tokenId) {
    //         setToken(tokenId)
    //     } else {
    //         getToken()
    //     }
    // }, []);

    return token;
}