const express = require('express');
const WebSocket = require("ws");
const app = express();
const { waitForMessageWS, wss } = require("../websocket/web_socket_server");
const SerialPortHandler = require('../SerialStructure/serial_and_middlewareCommunication');

const wswriteData = (data) => {
    wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(data);
        }
    });
}
const sleep = async (ms) => new Promise(resolve => setTimeout(resolve, ms));

const refx = new SerialPortHandler('REFX', 115200, 'MiddleWare', wswriteData); // Replace with your port
const l14 = new SerialPortHandler('L14', 115200, "MiddleWare", wswriteData); // Replace with your port
// const l34 = new SerialPortHandler('L34', 115200, "MiddleWare", wswriteData); // Replace with your port
// const l56 = new SerialPortHandler('L56', 115200, "MiddleWare", wswriteData); // Replace with your port
// const l78 = new SerialPortHandler('L78', 115200, "MiddleWare", wswriteData); // Replace with your port
// const l910 = new SerialPortHandler('L910', 115200, "MiddleWare", wswriteData); // Replace with your port
// const l1112 = new SerialPortHandler('L1112', 115200, "MiddleWare", wswriteData); // Replace with your port
const b1c1 = new SerialPortHandler('B1C1', 115200, "MiddleWare", wswriteData); // Replace with your port
const b2c2 = new SerialPortHandler('B2C2', 115200, "MiddleWare", wswriteData); // Replace with your port

app.get('/:module', async (req, res) => {
    const port = req.params.module;
    let response = '';
    switch (port) {
        case 'LED':
            response = await refx.writeData(JSON.stringify({ mod: "REFL", ...req.query }));
            break;
        case 'REF1':
            response = await refx.writeData(JSON.stringify({ mod: "REF1", ...req.query }));
            break;
        case 'REF2':
            let data4 = { mod: "REF2", ...req.query };
            response = await refx.writeData(JSON.stringify({ mod: "REF2", ...req.query }));
            break;
        case 'L1':
            response = await l14.writeData(JSON.stringify({ mod: "L1", ...req.query }));
            break;
        // case 'L2':
        //     response = await l12.writeData(JSON.stringify({ mod: "L2", ...req.query }));
        //     break;
        // case 'L3':
        //     response = await l34.writeData(JSON.stringify({ mod: "L3", ...req.query }));
        //     break;
        case 'L4':
            response = await l14.writeData(JSON.stringify({ mod: "L4", ...req.query }));
            break;
        // case 'L5':
        //     response = await l56.writeData(JSON.stringify({ mod: "L5", ...req.query }));
        //     break;
        // case 'L6':
        //     response = await l56.writeData(JSON.stringify({ mod: "L6", ...req.query }));
        //     break;
        // case 'L7':
        //     response = await l78.writeData(JSON.stringify({ mod: "L7", ...req.query }));
        //     break;
        // case 'L8':
        //     response = await l78.writeData(JSON.stringify({ mod: "L8", ...req.query }));
        //     break;
        // case 'L9':
        //     response = await l910.writeData(JSON.stringify({ mod: "L9", ...req.query }));
        //     break;
        // case 'L10':
        //     response = await l910.writeData(JSON.stringify({ mod: "L10", ...req.query }));
        //     break;
        // case 'L11':
        //     response = await l1112.writeData(JSON.stringify({ mod: "L11", ...req.query }));
        //     break;
        // case 'L12':
        //     response = await l1112.writeData(JSON.stringify({ mod: "L12", ...req.query }));
        //     break;
        case 'BL1':
            response = await b1c1.writeData(JSON.stringify({ mod: "BL", ...req.query }));
            break;
        case 'BL2':
            response = await b2c2.writeData(JSON.stringify({ mod: "BL", ...req.query }));
            break;
        case 'C1':
            response = await b1c1.writeData(JSON.stringify({ mod: "CL", ...req.query }));
            break;
        case 'C2':
            response = await b2c2.writeData(JSON.stringify({ mod: "CL", ...req.query }));
            break;
        default:
            response = 'Invalid port';
            break;
    }
    res.sendStatus(200);
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});