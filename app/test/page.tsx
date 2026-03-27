// "use client";
//
// import {useCallback, useEffect, useLayoutEffect, useMemo, useState} from "react";
// import {useCrossTabState} from "@/app/components/hooks/useCrossTabState";
// import {useRouter} from "next/navigation";
//
//
// function expensiveCalculation(no: number) {
//     return no * 1000;
// }
//
// function TestComp({no}: {no: number}) {
//     const [state, setState] = useState<number>(0);
//
//     useCallback(() => {
//         setState(expensiveCalculation(no))
//     }, [no]);
//
//     return <div className={"text-white"}>
//         <div>This is result:- ${state}</div>
//     </div>
// }
//
// export default function Page() {
//     const [count, setCount] = useState(1)
//     // const [dark, setDark] = useState(false)
//     // const [state, updateState] = useCrossTabState("theme_mode", false);
//
//     const router = useRouter();
//     useEffect(() => {
//         const id = setInterval(() => {
//             console.log("running");
//         }, 1000);
//
//         return () => {
//             clearInterval(id);
//         }
//     }, []);
//
//
//     useEffect(() => {
//         const id = setInterval(() => {
//             console.log(count);
//         }, 1000);
//
//         return () => {
//             clearInterval(id)
//         }
//     }, [count]);
//
//     // function getMode() {
//     //     const darkMode = localStorage.getItem("dark_mode")
//     //
//     //     setDark(!!darkMode)
//     // }
//     //
//     // function setMode(isDark: boolean){
//     //     setDark(isDark)
//     //
//     //     if (isDark) {
//     //         localStorage.setItem("dark_mode", "1")
//     //     } else {
//     //         localStorage.removeItem("dark_mode")
//     //     }
//     // }
//     //
//     // useEffect(() => {
//     //     setInterval(() => {
//     //         getMode()
//     //     }, 500)
//     // }, [])
//
//     // return <div className={`flex gap-4 h-dvh w-dvw ${state ? "bg-black text-white" : "bg-white text-black"}`}>
//     //     <button className={"border border-amber-200"} onClick={() => updateState(false)}>Light</button>
//     //     <button className={"border border-amber-200"} onClick={() => updateState(true)}>Dark</button>
//     // </div>
//
//     return <div>
//         <button onClick={()=> setCount(e=>e+1)}>{count}</button>
//         <div>Hello world</div>
//         <button onClick={() => {
//             router.push("/")
//         }}>Go Home</button>
//
//         <TestComp no={1} />
//     </div>
// }



import CompanyData from "@/app/components/CompanyData";

export default async function Page() {
    const data = await fetch("https://jsonplaceholder.typicode.com/users")
    const response  = await data.json();


    return <div>
        <CompanyData response={response}/>
    </div>
}