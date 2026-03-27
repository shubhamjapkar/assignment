"use client";

import {useEffect, useState} from "react";


function CompanyDetails({company}: {company: any}) {
    const [dropdown, setDroupDown] = useState(false);

    return <div>
        <button onClick={() => {
            setDroupDown((e)=> !e)
        }} className={"bg-gray-400 font-bold text-2xl cursor-pointer"}>{company.companyName}</button>

        <div className={`transform duration-1000 ${dropdown ? "max-h-fit flex" : "max-h-0 hidden"}`}>
            {company?.data.map((e, i) => <div key={i}>
                <div key={i} className={"flex flex-col gap-2  p-4 w-full border border-yellow-50 bg-gray-400 hover:bg-yellow-100 text-black hover:p-2 transform duration-1000 "}>
                    <div>Name:- {e.name}</div>
                    <div>Username :- {e.username}</div>
                    <div>Email :- {e.email}</div>
                    <div>Company :- {e?.company?.name}</div>
                    <div>City :- {e?.address?.city}</div>
                </div>
            </div>)}
        </div>
    </div>
}

function CompanyWiseUser({response}: {response: any}) {
    const [users, setUsers] = useState([])
    useEffect(() => {
        const set = new Set("");

        response.map((e: any)=> {
            if (e?.company?.name) {
                set.add(e?.company?.name)
            }
        })

        const companyName = [...set];

        const data:any = []
        companyName.map((company) => {
            const companyData = response.filter((e)=> company === e.company.name)
            data.push({
                companyName: company,
                data: companyData
            })
        })

        setUsers(data)
    }, [])


    return <div>
        <h3>Company wise users</h3>

        <div className={"flex flex-col gap-2"}>
            {
                users.map((u, i)=> {
                    return <CompanyDetails company={u} key={i} />
                })
            }
        </div>
    </div>
}

function Tabs({tab, response}: {tab: number, response: any}) {

    switch (tab) {
        case 1:
            return <CompanyWiseUser response={response} />
        default:
            return <div>Nothing Here</div>
    }
}

export default function CompanyData({response}: {response: any}) {
    const [tab, setTab] = useState<number>(1)

    if (!response) {
        return null;
    }

    return <div className={"p-4"}>
        <div>
            <button>Inside</button>
        </div>

        <Tabs tab={tab} response={response} />
    </div>
}


// return <div className={"flex flex-col gap-4 w-full p-4"}>
//     {response.map((res: any, key: number)=> {
//         return <div key={key} className={"flex flex-col gap-2  p-4 w-full border border-yellow-50 bg-gray-400 hover:bg-yellow-100 text-black hover:p-2 transform duration-1000 "}>
//             <div>Name:- {res.name}</div>
//             <div>Username :- {res.username}</div>
//             <div>Email :- {res.email}</div>
//             <div>Company :- {res?.company?.name}</div>
//             <div>City :- {res?.address?.city}</div>
//         </div>
//     })}
// </div>