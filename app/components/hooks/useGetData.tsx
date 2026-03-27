"use client";

import {useEffect, useState} from "react";
import auth from "@/app/components/hooks/auth";

export default function useGetData() {
    const [data, setData] = useState(null);
    const auth_id = auth()

    useEffect(() => {
        // if (!!auth_id) return;

        // try {
        //     const apiResponse = await fetch(`http://`, {autharization: auth_id}).then((e)=> e.json())
        //     setData(apiResponse);
        // } else {
        //     throw Error("something is wrong")
        // }
    }, [auth_id]);

    return data;
}
