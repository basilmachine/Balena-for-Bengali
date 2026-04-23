'use strict';
const SerialPortHandler = require('../SerialStructure/serialCommunication');
const sleep = async (ms) => new Promise(resolve => setTimeout(resolve, ms));

function check_res(res, err_msg) {
    if (res === "Error") {
        console.log("Exiting");
        console.log(`${JSON.stringify(res)}`);
        // wsSend("error_logs", { message: `${JSON.stringify(res)}` });
        throw new Error(`${JSON.stringify(res)}`);
    }
}

let recipe;

if (process.argv.length < 4) {
    console.log('Less Than Needed Input Provided. Exiting');
    process.exit(0);
} else if (process.argv.length > 4) {
    console.log('More Than Needed Input Provided. Exiting');
    process.exit(0);
}

let blender;
let blending;

(async () => {


    if (process.argv[2] === "1") {
        blender = new SerialPortHandler('B1C1', 115200, "Blender1");
    } else if (process.argv[2] === "2") {
        blender = new SerialPortHandler('B2C2', 115200, "Blender2");
    } else {
        console.log("Input Invalid");
        process.exit(0);
    }

    blending = process.argv[3];
    await sleep(4000);

    let start = Date.now();
    if (blending === "medium") {
        let res = await blender.combine_commands({ command: "bgantry_goto", speed: "150", given_position: "85" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        res = await blender.combine_commands({ command: "blender_start" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        await blender.sleep(500);

        res = await blender.combine_commands({ command: "bgantry_goto_with_steps", speed: "150", given_position: "140", delay: "500", steps: "10" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        await blender.sleep(5000);

        res = await blender.combine_commands({ command: "bgantry_goto_with_steps", speed: "150", given_position: "80", delay: "0", steps: "10" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        await blender.sleep(2000);

        res = await blender.combine_commands({ command: "bgantry_goto", speed: "150", given_position: "140" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        res = await blender.combine_commands({ command: "blender_stop" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        res = await blender.combine_commands({ command: "bgantry_goto", speed: "150", given_position: "60" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        await blender.sleep(2000);

        res = await blender.combine_commands({ command: "bgantry_goto", speed: "150", given_position: "85" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        res = await blender.combine_commands({ command: "blender_start" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);
        await blender.sleep(500);

        res = await blender.combine_commands({ command: "bgantry_goto", speed: "150", given_position: "140" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        res = await blender.combine_commands({ command: "bgantry_goto", speed: "150", given_position: "80" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        res = await blender.combine_commands({ command: "blender_stop" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        res = await blender.combine_commands({ command: "bgantry_goto", speed: "150", given_position: "60" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        await blender.sleep(1000);

        res = await blender.combine_commands({ command: "bgantry_home" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        let end = Date.now();
        console.log(`High Blending Pattern Time taken: ${end - start} ms`);
    } else if (blending === "high") {
        let res = await blender.combine_commands({ command: "bgantry_goto", speed: "150", given_position: "85" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        res = await blender.combine_commands({ command: "blender_start" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);
        await blender.sleep(500);

        res = await blender.combine_commands({ command: "bgantry_goto_with_steps", speed: "150", given_position: "140", delay: "500", steps: "10" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        await blender.sleep(5000);

        res = await blender.combine_commands({ command: "bgantry_goto_with_steps", speed: "150", given_position: "80", delay: "0", steps: "10" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        await blender.sleep(2000);

        res = await blender.combine_commands({ command: "bgantry_goto", speed: "150", given_position: "140" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        res = await blender.combine_commands({ command: "blender_stop" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        res = await blender.combine_commands({ command: "bgantry_goto", speed: "150", given_position: "60" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        await blender.sleep(2000);

        res = await blender.combine_commands({ command: "bgantry_goto", speed: "150", given_position: "85" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        res = await blender.combine_commands({ command: "blender_start" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);
        await blender.sleep(500);

        for (let i = 0; i < 3; i++) {
            res = await blender.combine_commands({ command: "bgantry_goto", speed: "150", given_position: "140" });
            console.log(`Outer: ${JSON.stringify(res)}\n`);
            res = await blender.combine_commands({ command: "get_enc_val" });
            console.log(`Outer: ${JSON.stringify(res)}\n`);
            check_res(res);

            res = await blender.combine_commands({ command: "bgantry_goto", speed: "150", given_position: "80" });
            console.log(`Outer: ${JSON.stringify(res)}\n`);
            res = await blender.combine_commands({ command: "get_enc_val" });
            console.log(`Outer: ${JSON.stringify(res)}\n`);
            check_res(res);
        }

        res = await blender.combine_commands({ command: "blender_stop" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        res = await blender.combine_commands({ command: "bgantry_goto", speed: "150", given_position: "60" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        await blender.sleep(1000);

        res = await blender.combine_commands({ command: "bgantry_home" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        let end = Date.now();
        console.log(`Medium Blending Pattern Time taken: ${end - start} ms`);
    } else if (blending === "low") {
        let res = await blender.combine_commands({ command: "bgantry_goto", speed: "150", given_position: "85" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        res = await blender.combine_commands({ command: "blender_start" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);
        await blender.sleep(500);

        res = await blender.combine_commands({ command: "bgantry_goto", speed: "150", given_position: "140" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        await blender.sleep(3000);

        res = await blender.combine_commands({ command: "bgantry_goto", speed: "150", given_position: "80" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        await blender.sleep(1000);

        res = await blender.combine_commands({ command: "bgantry_goto", speed: "150", given_position: "140" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        res = await blender.combine_commands({ command: "bgantry_goto", speed: "150", given_position: "80" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        res = await blender.combine_commands({ command: "blender_stop" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        res = await blender.combine_commands({ command: "bgantry_goto", speed: "150", given_position: "60" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        await blender.sleep(1000);

        res = await blender.combine_commands({ command: "bgantry_home" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        let end = Date.now();
        console.log(`Low Blending Pattern Time taken: ${end - start} ms`);
    } else {
        let res = await blender.combine_commands({ command: "bgantry_goto", speed: "150", given_position: "85" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        res = await blender.combine_commands({ command: "blender_start" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);
        await blender.sleep(500);

        res = await blender.combine_commands({ command: "bgantry_goto_with_steps", speed: "150", given_position: "140", delay: "500", steps: "10" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        await blender.sleep(5000);

        res = await blender.combine_commands({ command: "bgantry_goto_with_steps", speed: "150", given_position: "80", delay: "0", steps: "10" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        await blender.sleep(2000);

        res = await blender.combine_commands({ command: "bgantry_goto", speed: "150", given_position: "140" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        res = await blender.combine_commands({ command: "blender_stop" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        res = await blender.combine_commands({ command: "bgantry_goto", speed: "150", given_position: "60" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        await blender.sleep(2000);

        res = await blender.combine_commands({ command: "bgantry_goto", speed: "150", given_position: "85" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        res = await blender.combine_commands({ command: "blender_start" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);
        await blender.sleep(500);

        res = await blender.combine_commands({ command: "bgantry_goto", speed: "150", given_position: "140" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        res = await blender.combine_commands({ command: "bgantry_goto", speed: "150", given_position: "80" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        res = await blender.combine_commands({ command: "blender_stop" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        res = await blender.combine_commands({ command: "bgantry_goto", speed: "150", given_position: "60" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        res = await blender.combine_commands({ command: "get_enc_val" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        await blender.sleep(1000);

        res = await blender.combine_commands({ command: "bgantry_home" });
        console.log(`Outer: ${JSON.stringify(res)}\n`);
        check_res(res);

        let end = Date.now();
        console.log(`High Blending Pattern Time taken: ${end - start} ms`);
    }

    process.exit(0);
})();

// process.on('SIGTERM', async() => {
//     if (blender.port && blender.isConnected) {
//         blender.port.close();
//     }
//     await sleep(5000);
//     process.exit();
// });

// process.on('SIGINT', async() => {
//     if (blender.port && blender.isConnected) {
//         blender.port.close();
//     }
//     await sleep(5000);
//     process.exit();
// });

// process.on('null', async() => {
//     if (blender.port && blender.isConnected) {
//         blender.port.close();
//     }
//     await sleep(5000);
//     process.exit();
// });