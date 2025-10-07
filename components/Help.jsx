import { Collapse } from "antd";

function Help() {
    const text = `
        A dog is a type of domesticated animal.
        Known for its loyalty and faithfulness,
        it can be found as a welcome guest in many households across the world.
    `;

    const items = [
        {
            key: '1',
            label: 'FAQ 1',
            children: <p>{text}</p>,
        },
        {
            key: '2',
            label: 'FAQ 2',
            children: <p>{text}</p>,
        }
    ];

    return (
        <>
            <h1 className="mb-8 text-3xl font-bold">FaQ</h1>
            <Collapse items={items} defaultActiveKey={['1']} />
        </>
    )
}

export default Help
