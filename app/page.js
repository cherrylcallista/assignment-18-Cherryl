"use client"
import { Tabs } from "antd";
import { Profile, Settings, Help } from "@/components/componentExport"

export default function Home() {
    const items = [
        {
            key: '1',
            label: 'Profile',
            children: <Profile />,
        },
        {
            key: '2',
            label: 'Settings',
            children: <Settings />,
        },
        {
            key: '3',
            label: 'Help',
            children: <Help />,
        },
    ];
    return (
        <>
            <Tabs defaultActiveKey="1" items={items} />
        </>
    );
}
