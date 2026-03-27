"use client";

import {useEffect, useMemo, useRef, useState} from "react";


export function useCrossTabState(channelName: string, initialValue: boolean) {
    const [state, setState] = useState<boolean>(initialValue);
    let channelRef: any = Object.create({current: null})

    console.log(channelRef.current, "___channelRef")

    useEffect(() => {
        if (typeof window === "undefined") return;

        channelRef.current = new BroadcastChannel(channelName);

        channelRef.onmessage = (event: any) => {
            setState(event.data);
        };

        return () => {
            channelRef.close();
        };
    }, [channelName]);

    const updateState = (newValue: boolean) => {
        setState(newValue); // update current tab
        channelRef?.current?.postMessage(newValue); // broadcast to other tabs
    };

    return [state, updateState] as const;
}