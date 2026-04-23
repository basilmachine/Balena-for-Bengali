const modules = {
    REFX: {
        set_color: {
            promise_retry: true,
            service_retry: false,
            critical_retry: false,
            sw_promise: "{REFL,LD,CL}",
            wait_time: 5000,
        },
        getR1IRs: {
            promise_retry: true,
            service_retry: false,
            critical_retry: false,
            sw_promise: "{REF1,IR1,",
            wait_time: 1000,
        },
        getR2IRs: {
            promise_retry: true,
            service_retry: false,
            critical_retry: false,
            sw_promise: "{REF2,IR2,",
            wait_time: 1000,
        },
        home_ref1: {
            promise_retry: true,
            service_retry: true,
            critical_retry: false,
            sw_promise: "{REF1,H,",
            wait_time: 20000,
            responses: [
                "{REF1,H,CL}",
                "{REF1,H,ERT}",
                "{REF1,H,ERR}",
                "{REF1,H,ERN}",
            ]
        },
        home_ref2: {
            promise_retry: true,
            service_retry: true,
            critical_retry: false,
            sw_promise: "{REF2,H,",
            wait_time: 20000,
            responses: [
                "{REF2,H,CL}",
                "{REF2,H,ERT}",
                "{REF2,H,ERR}",
                "{REF2,H,ERN}",
            ]
        },
        left_home_ref1: {
            promise_retry: true,
            service_retry: true,
            critical_retry: false,
            sw_promise: "{REF1,LH,",
            wait_time: 20000,
            responses: [
                "{REF1,LH,CL}",
                "{REF1,LH,ERT}",
                "{REF1,LH,ERR}",
                "{REF1,LH,ERN}",
            ]
        },
        right_home_ref1: {
            promise_retry: true,
            service_retry: true,
            critical_retry: false,
            sw_promise: "{REF1,RH,",
            wait_time: 20000,
            responses: [
                "{REF1,RH,CL}",
                "{REF1,RH,ERT}",
                "{REF1,RH,ERL}",
                "{REF1,RH,ERN}",
            ]
        },
        left_home_ref2: {
            promise_retry: true,
            service_retry: true,
            critical_retry: false,
            sw_promise: "{REF2,LH,",
            wait_time: 20000,
            responses: [
                "{REF2,LH,CL}",
                "{REF2,LH,ERT}",
                "{REF2,LH,ERR}",
                "{REF2,LH,ERN}",
            ]
        },
        right_home_ref2: {
            promise_retry: true,
            service_retry: true,
            critical_retry: false,
            sw_promise: "{REF2,RH,",
            wait_time: 20000,
            responses: [
                "{REF2,RH,CL}",
                "{REF2,RH,ERT}",
                "{REF2,RH,ERL}",
                "{REF2,RH,ERN}",
            ]
        },
        jog_left_ref1: {
            promise_retry: true,
            service_retry: true,
            critical_retry: false,
            sw_promise: "{REF1,JL,",
            wait_time: 20000,
            responses: [
                "{REF1,JL,CL}",
                "{REF1,JL,ERT}",
                "{REF1,JL,ERR}",
                "{REF1,JL,ERN}",
            ]
        },
        jog_right_ref1: {
            promise_retry: true,
            service_retry: true,
            critical_retry: false,
            sw_promise: "{REF1,JR,",
            wait_time: 20000,
            responses: [
                "{REF1,JR,CL}",
                "{REF1,JR,ERT}",
                "{REF1,JR,ERL}",
                "{REF1,JR,ERN}",
            ]
        },
        jog_left_ref2: {
            promise_retry: true,
            service_retry: true,
            critical_retry: false,
            sw_promise: "{REF2,JL,",
            wait_time: 20000,
            responses: [
                "{REF2,JL,CL}",
                "{REF2,JL,ERT}",
                "{REF2,JL,ERR}",
                "{REF2,JL,ERN}",
            ]
        },
        jog_right_ref2: {
            promise_retry: true,
            service_retry: true,
            critical_retry: false,
            sw_promise: "{REF2,JR,",
            wait_time: 20000,
            responses: [
                "{REF2,JR,CL}",
                "{REF2,JR,ERT}",
                "{REF2,JR,ERL}",
                "{REF2,JR,ERN}",
            ]
        }
    },
    B1C1: {
        blender_start: {
            promise_retry: true,
            service_retry: true,
            critical_retry: true,
            sw_promise: "{B1,BLM,STR,",
            wait_time: 5000,
            responses: [
                "{B1,BLM,STR,CL}",
                "{B1,BLM,STR,ER}",
                "{B1,BLM,STR,ERC}",
            ],
            critical_retry_command: {
                "{B1,BLM,STR,ERP}": [
                    { mod: "BL", command: "bgantry_home" },
                    { mod: "BL", command: "bgantry_goto", position: "85", speed: "150" },
                    { mod: "BL", command: "blender_start" },
                ],
                "{B1,BLM,STR,ER}": [
                    { mod: "BL", command: "bgantry_home" },
                    { mod: "BL", command: "bgantry_goto", position: "85", speed: "150" },
                    { mod: "BL", command: "blender_start" },
                ]
            }
        },
        blender_stop: {
            promise_retry: true,
            service_retry: true,
            critical_retry: false,
            sw_promise: "{B1,BLM,STP,",
            wait_time: 5000,
            responses: [
                "{B1,BLM,STP,CL}",
                "{B1,BLM,STP,ER}"
            ]
        },
        set_mode: {
            promise_retry: true,
            service_retry: true,
            critical_retry: false,
            sw_promise: "{B1,SM,",
            wait_time: 5000,
            responses: [
                "{B1,SM,1}",
                "{B1,SM,0}"
            ]
        },
        blender_run_timed: {
            promise_retry: true,
            service_retry: true,
            critical_retry: false,
            sw_promise: "{B1,BRT,",
            wait_time: 15000,
            responses: [
                "{B1,BRT,CL}",
                "{B1,BRT,ERT}"
            ]
        },
        bgantry_home: {
            promise_retry: true,
            service_retry: true,
            critical_retry: false,
            sw_promise: "{B1,BGH,",
            wait_time: 15000,
            responses: [
                "{B1,BGH,CL}",
                "{B1,BGH,ERT}",
                "{B1,BGH,ERD}",
                "{B1,BGH,ERN}"
            ]
        },
        bgantry_clean: {
            promise_retry: true,
            service_retry: true,
            critical_retry: true,
            sw_promise: "{B1,BGC,",
            wait_time: 20000,
            responses: [
                "{B1,BGC,CL}",
                "{B1,BGC,ERT}",
                "{B1,BGC,ERH}",
                "{B1,BGC,ERN}",
            ],
            critical_retry_command: {
                "{B1,BGC,ER}": [
                    { mod: "BL", command: "bgantry_home" },
                    { mod: "BL", command: "bgantry_clean" },
                ]
            }
        },
        bgantry_goto: {
            promise_retry: true,
            service_retry: true,
            critical_retry: false,
            sw_promise: "{B1,BGG,",
            wait_time: 15000,
            responses: [
                "{B1,BGG,CL}",
                "{B1,BGG,ER}"
            ]
        },
        bgantry_goto_with_steps: {
            promise_retry: true,
            service_retry: true,
            critical_retry: false,
            sw_promise: "{B1,BGS,",
            wait_time: 45000,
            responses: [
                "{B1,BGS,CL}",
                "{B1,BGS,ER}"
            ]
        },
        get_enc_val: {
            promise_retry: true,
            service_retry: false,
            critical_retry: false,
            sw_promise: "{B1,ENCV,",
            wait_time: 5000
        },
        pump_run_timed: {
            promise_retry: false,
            service_retry: false,
            critical_retry: true,
            sw_promise: "{B1,PUMP,",
            wait_time: 15000,
            critical_retry_command: {
                "Promise Error": [
                    { mod: "BL", command: "get_enc_val" }
                ]
            }
        },
        drain_close: {
            promise_retry: true,
            service_retry: true,
            critical_retry: false,
            sw_promise: "{B1,CD,",
            wait_time: 25000,
            responses: [
                "{B1,CD,CL}",
                "{B1,CD,ERT}",
                "{B1,CD,ERU}",
                "{B1,CD,ERN}"
            ]
        },
        drain_open: {
            promise_retry: true,
            service_retry: true,
            critical_retry: false,
            sw_promise: "{B1,OD,",
            wait_time: 15000,
            responses: [
                "{B1,OD,CL}",
                "{B1,OD,ERT}",
                "{B1,OD,ERU}",
                "{B1,OD,ERN}"
            ]
        }
    },
    B2C2: {
        blender_start: {
            promise_retry: true,
            service_retry: true,
            critical_retry: true,
            sw_promise: "{B2,BLM,STR,",
            wait_time: 5000,
            responses: [
                "{B2,BLM,STR,CL}",
                "{B2,BLM,STR,ER}",
                "{B2,BLM,STR,ERC}",
            ],
            critical_retry_command: {
                "{B2,BLM,STR,ERP}": [
                    { mod: "B2", command: "bgantry_home" },
                    { mod: "B2", command: "bgantry_goto", position: "85", speed: "150" },
                    { mod: "B2", command: "blender_start" },
                ],
                "{B2,BLM,STR,ER}": [
                    { mod: "B2", command: "bgantry_home" },
                    { mod: "B2", command: "bgantry_goto", position: "85", speed: "150" },
                    { mod: "B2", command: "blender_start" },
                ]
            }
        },
        blender_stop: {
            promise_retry: true,
            service_retry: true,
            critical_retry: false,
            sw_promise: "{B2,BLM,STP,",
            wait_time: 5000,
            responses: [
                "{B2,BLM,STP,CL}",
                "{B2,BLM,STP,ER}"
            ]
        },
        set_mode: {
            promise_retry: true,
            service_retry: true,
            critical_retry: false,
            sw_promise: "{B2,SM,",
            wait_time: 5000,
            responses: [
                "{B2,SM,1}",
                "{B2,SM,0}"
            ]
        },
        blender_run_timed: {
            promise_retry: true,
            service_retry: true,
            critical_retry: false,
            sw_promise: "{B2,BRT,",
            wait_time: 15000,
            responses: [
                "{B2,BRT,CL}",
                "{B2,BRT,ERT}"
            ]
        },
        bgantry_home: {
            promise_retry: true,
            service_retry: true,
            critical_retry: false,
            sw_promise: "{B2,BGH,",
            wait_time: 15000,
            responses: [
                "{B2,BGH,CL}",
                "{B2,BGH,ERT}",
                "{B2,BGH,ERI}",
                "{B2,BGH,ERD}",
                "{B2,BGH,ERN}"
            ]
        },
        bgantry_clean: {
            promise_retry: true,
            service_retry: true,
            critical_retry: true,
            sw_promise: "{B2,BGC,",
            wait_time: 20000,
            responses: [
                "{B2,BGC,CL}",
                "{B2,BGC,ERT}",
                "{B2,BGC,ERH}",
                "{B2,BGC,ERN}",
            ],
            critical_retry_command: {
                "{B2,BGC,ER}": [
                    { mod: "B2", command: "bgantry_home" },
                    { mod: "B2", command: "bgantry_clean" },
                ]
            }
        },
        bgantry_goto: {
            promise_retry: true,
            service_retry: true,
            critical_retry: false,
            sw_promise: "{B2,BGG,",
            wait_time: 15000,
            responses: [
                "{B2,BGG,CL}",
                "{B2,BGG,ER}"
            ]
        },
        bgantry_goto_with_steps: {
            promise_retry: true,
            service_retry: true,
            critical_retry: false,
            sw_promise: "{B2,BGS,",
            wait_time: 25000,
            responses: [
                "{B2,BGS,CL}",
                "{B2,BGS,ER}"
            ]
        },
        get_enc_val: {
            promise_retry: true,
            service_retry: false,
            critical_retry: false,
            sw_promise: "{B2,ENCV,",
            wait_time: 5000
        },
        pump_run_timed: {
            promise_retry: false,
            service_retry: false,
            critical_retry: true,
            sw_promise: "{B2,PUMP,",
            wait_time: 15000,
            critical_retry_command: {
                "Promise Error": [
                    { mod: "B2", command: "get_enc_val" }
                ]
            }
        },
        drain_close: {
            promise_retry: true,
            service_retry: true,
            critical_retry: false,
            sw_promise: "{B2,CD,",
            wait_time: 25000,
            responses: [
                "{B2,CD,CL}",
                "{B2,CD,ERT}",
                "{B2,CD,ERU}",
                "{B2,CD,ERN}"
            ]
        },
        drain_open: {
            promise_retry: true,
            service_retry: true,
            critical_retry: false,
            sw_promise: "{B2,OD,",
            wait_time: 15000,
            responses: [
                "{B2,OD,CL}",
                "{B2,OD,ERT}",
                "{B2,OD,ERU}",
                "{B2,OD,ERN}"
            ]
        }
    },

    L14: {
        stepper_motor_run_volume_L1: {
            promise_retry: false,
            service_retry: false,
            critical_retry: false,
            sw_promise: "{L1,PL,",
            wait_time: 50000,
            responses: [
                "{L1,PL,CL}"
            ],
            critical_retry_command: {
                "Promise Error": [
                    { mod: "L1", command: "get_Liq_lms" }
                ],
                "{L1,PL,ER}": [
                    { mod: "L1", command: "get_Li_lms" }
                ]
            }
        },
        stepper_motor_run_timed_L1: {
            promise_retry: false,
            service_retry: false,
            critical_retry: false,
            sw_promise: "{L1,F3,",
            responses: [
                "{L1,F3,CL}"
            ],
            wait_time: 45000,
            critical_retry_command: {
                "Promise Error": [
                    { mod: "L1", command: "get_Liq_lms" }
                ]
            }
        },
        get_Liq_lms: {
            promise_retry: true,
            service_retry: false,
            critical_retry: false,
            sw_promise: "{L1,LQS,",
            wait_time: 5000,
        },

        stepper_motor_run_volume_L4: {
            promise_retry: false,
            service_retry: false,
            critical_retry: false,
            sw_promise: "{L4,PL,",
            wait_time: 50000,
            responses: [
                "{L4,PL,CL}"
            ],
            critical_retry_command: {
                "Promise Error": [
                    { mod: "L1", command: "get_Liq_lms" }
                ],
                "{L4,PL,ER}": [
                    { mod: "L1", command: "get_Li_lms" }
                ]
            }
        },
        stepper_motor_run_timed_L4: {
            promise_retry: false,
            service_retry: false,
            critical_retry: false,
            sw_promise: "{L4,F3,",
            responses: [
                "{L4,F3,CL}"
            ],
            wait_time: 45000,
            critical_retry_command: {
                "Promise Error": [
                    { mod: "L4", command: "get_Liq_lms" }
                ]
            }
        },
    },

    // L34: {
    //     stepper_motor_run_volume_L3: {
    //         promise_retry: false,
    //         service_retry: true,
    //         critical_retry: true,
    //         sw_promise: "{L3,PL,",
    //         wait_time: 50000,
    //         responses: [
    //             "{L3,PL,CL}"
    //         ],
    //         critical_retry_command: {
    //             "Promise Error": [
    //                 { command: "get_Liq_lms" }
    //             ],
    //             "{L3,PL,ER}": [
    //                 { command: "get_Li_lms" }
    //             ]
    //         }
    //     },
    //     stepper_motor_run_timed_L3: {
    //         promise_retry: false,
    //         service_retry: true,
    //         critical_retry: true,
    //         sw_promise: "{L3,F3,",
    //         responses: [
    //             "{L3,F3,CL}"
    //         ],
    //         wait_time: 45000,
    //         critical_retry_command: {
    //             "Promise Error": [
    //                 { command: "get_Liq_lms" }
    //             ]
    //         }
    //     },
    //     get_Liq_lms_L3: {
    //         promise_retry: true,
    //         service_retry: false,
    //         critical_retry: false,
    //         sw_promise: "{L3,LQS,",
    //         wait_time: 5000,
    //     },
    //     get_Li_lms_L3: {
    //         promise_retry: false,
    //         service_retry: false,
    //         critical_retry: false,
    //         sw_promise: "{L3,LQS,",
    //         wait_time: 1000,
    //     },

    //     stepper_motor_run_volume_L4: {
    //         promise_retry: false,
    //         service_retry: true,
    //         critical_retry: true,
    //         sw_promise: "{L4,PL,",
    //         wait_time: 50000,
    //         responses: [
    //             "{L4,PL,CL}"
    //         ],
    //         critical_retry_command: {
    //             "Promise Error": [
    //                 { command: "get_Liq_lms" }
    //             ],
    //             "{L4,PL,ER}": [
    //                 { command: "get_Li_lms" }
    //             ]
    //         }
    //     },
    //     stepper_motor_run_timed_L4: {
    //         promise_retry: false,
    //         service_retry: true,
    //         critical_retry: true,
    //         sw_promise: "{L4,F3,",
    //         responses: [
    //             "{L4,F3,CL}"
    //         ],
    //         wait_time: 45000,
    //         critical_retry_command: {
    //             "Promise Error": [
    //                 { command: "get_Liq_lms" }
    //             ]
    //         }
    //     },
    //     get_Liq_lms_L4: {
    //         promise_retry: true,
    //         service_retry: false,
    //         critical_retry: false,
    //         sw_promise: "{L4,LQS,",
    //         wait_time: 5000,
    //     },
    //     get_Li_lms_L4: {
    //         promise_retry: false,
    //         service_retry: false,
    //         critical_retry: false,
    //         sw_promise: "{L4,LQS,",
    //         wait_time: 1000,
    //     },
    // },

    // L56: {
    //     stepper_motor_run_volume_L5: {
    //         promise_retry: false,
    //         service_retry: true,
    //         critical_retry: true,
    //         sw_promise: "{L5,PL,",
    //         wait_time: 50000,
    //         responses: [
    //             "{L5,PL,CL}"
    //         ],
    //         critical_retry_command: {
    //             "Promise Error": [
    //                 { command: "get_Liq_lms" }
    //             ],
    //             "{L5,PL,ER}": [
    //                 { command: "get_Li_lms" }
    //             ]
    //         }
    //     },
    //     stepper_motor_run_timed_L5: {
    //         promise_retry: false,
    //         service_retry: true,
    //         critical_retry: true,
    //         sw_promise: "{L5,F3,",
    //         responses: [
    //             "{L5,F3,CL}"
    //         ],
    //         wait_time: 45000,
    //         critical_retry_command: {
    //             "Promise Error": [
    //                 { command: "get_Liq_lms" }
    //             ]
    //         }
    //     },
    //     get_Liq_lms_L5: {
    //         promise_retry: true,
    //         service_retry: false,
    //         critical_retry: false,
    //         sw_promise: "{L5,LQS,",
    //         wait_time: 5000,
    //     },
    //     get_Li_lms_L5: {
    //         promise_retry: false,
    //         service_retry: false,
    //         critical_retry: false,
    //         sw_promise: "{L5,LQS,",
    //         wait_time: 1000,
    //     },

    //     stepper_motor_run_volume_L6: {
    //         promise_retry: false,
    //         service_retry: true,
    //         critical_retry: true,
    //         sw_promise: "{L6,PL,",
    //         wait_time: 50000,
    //         responses: [
    //             "{L6,PL,CL}"
    //         ],
    //         critical_retry_command: {
    //             "Promise Error": [
    //                 { command: "get_Liq_lms" }
    //             ],
    //             "{L6,PL,ER}": [
    //                 { command: "get_Li_lms" }
    //             ]
    //         }
    //     },
    //     stepper_motor_run_timed_L6: {
    //         promise_retry: false,
    //         service_retry: true,
    //         critical_retry: true,
    //         sw_promise: "{L6,F3,",
    //         responses: [
    //             "{L6,F3,CL}"
    //         ],
    //         wait_time: 45000,
    //         critical_retry_command: {
    //             "Promise Error": [
    //                 { command: "get_Liq_lms" }
    //             ]
    //         }
    //     },
    //     get_Liq_lms_L6: {
    //         promise_retry: true,
    //         service_retry: false,
    //         critical_retry: false,
    //         sw_promise: "{L6,LQS,",
    //         wait_time: 5000,
    //     },
    //     get_Li_lms_L6: {
    //         promise_retry: false,
    //         service_retry: false,
    //         critical_retry: false,
    //         sw_promise: "{L6,LQS,",
    //         wait_time: 1000,
    //     },
    // },
    
    // L78: {
    //     stepper_motor_run_volume_L7: {
    //         promise_retry: false,
    //         service_retry: true,
    //         critical_retry: true,
    //         sw_promise: "{L7,PL,",
    //         wait_time: 50000,
    //         responses: [
    //             "{L7,PL,CL}"
    //         ],
    //         critical_retry_command: {
    //             "Promise Error": [
    //                 { command: "get_Liq_lms" }
    //             ],
    //             "{L7,PL,ER}": [
    //                 { command: "get_Li_lms" }
    //             ]
    //         }
    //     },
    //     stepper_motor_run_timed_L7: {
    //         promise_retry: false,
    //         service_retry: true,
    //         critical_retry: true,
    //         sw_promise: "{L7,F3,",
    //         responses: [
    //             "{L7,F3,CL}"
    //         ],
    //         wait_time: 45000,
    //         critical_retry_command: {
    //             "Promise Error": [
    //                 { command: "get_Liq_lms" }
    //             ]
    //         }
    //     },
    //     get_Liq_lms_L7: {
    //         promise_retry: true,
    //         service_retry: false,
    //         critical_retry: false,
    //         sw_promise: "{L7,LQS,",
    //         wait_time: 5000,
    //     },
    //     get_Li_lms_L7: {
    //         promise_retry: false,
    //         service_retry: false,
    //         critical_retry: false,
    //         sw_promise: "{L7,LQS,",
    //         wait_time: 1000,
    //     },

    //     stepper_motor_run_volume_L8: {
    //         promise_retry: false,
    //         service_retry: true,
    //         critical_retry: true,
    //         sw_promise: "{L8,PL,",
    //         wait_time: 50000,
    //         responses: [
    //             "{L8,PL,CL}"
    //         ],
    //         critical_retry_command: {
    //             "Promise Error": [
    //                 { command: "get_Liq_lms" }
    //             ],
    //             "{L8,PL,ER}": [
    //                 { command: "get_Li_lms" }
    //             ]
    //         }
    //     },
    //     stepper_motor_run_timed_L8: {
    //         promise_retry: false,
    //         service_retry: true,
    //         critical_retry: true,
    //         sw_promise: "{L8,F3,",
    //         responses: [
    //             "{L8,F3,CL}"
    //         ],
    //         wait_time: 45000,
    //         critical_retry_command: {
    //             "Promise Error": [
    //                 { command: "get_Liq_lms" }
    //             ]
    //         }
    //     },
    //     get_Liq_lms_L8: {
    //         promise_retry: true,
    //         service_retry: false,
    //         critical_retry: false,
    //         sw_promise: "{L8,LQS,",
    //         wait_time: 5000,
    //     },
    //     get_Li_lms_L8: {
    //         promise_retry: false,
    //         service_retry: false,
    //         critical_retry: false,
    //         sw_promise: "{L8,LQS,",
    //         wait_time: 1000,
    //     },
    // },

    // L910: {
    //     stepper_motor_run_volume_L9: {
    //         promise_retry: false,
    //         service_retry: true,
    //         critical_retry: true,
    //         sw_promise: "{L9,PL,",
    //         wait_time: 50000,
    //         responses: [
    //             "{L9,PL,CL}"
    //         ],
    //         critical_retry_command: {
    //             "Promise Error": [
    //                 { command: "get_Liq_lms" }
    //             ],
    //             "{L9,PL,ER}": [
    //                 { command: "get_Li_lms" }
    //             ]
    //         }
    //     },
    //     stepper_motor_run_timed_L9: {
    //         promise_retry: false,
    //         service_retry: true,
    //         critical_retry: true,
    //         sw_promise: "{L9,F3,",
    //         responses: [
    //             "{L9,F3,CL}"
    //         ],
    //         wait_time: 45000,
    //         critical_retry_command: {
    //             "Promise Error": [
    //                 { command: "get_Liq_lms" }
    //             ]
    //         }
    //     },
    //     get_Liq_lms_L9: {
    //         promise_retry: true,
    //         service_retry: false,
    //         critical_retry: false,
    //         sw_promise: "{L9,LQS,",
    //         wait_time: 5000,
    //     },
    //     get_Li_lms_L9: {
    //         promise_retry: false,
    //         service_retry: false,
    //         critical_retry: false,
    //         sw_promise: "{L9,LQS,",
    //         wait_time: 1000,
    //     },

    //     stepper_motor_run_volume_L10: {
    //         promise_retry: false,
    //         service_retry: true,
    //         critical_retry: true,
    //         sw_promise: "{L10,PL,",
    //         wait_time: 50000,
    //         responses: [
    //             "{L10,PL,CL}"
    //         ],
    //         critical_retry_command: {
    //             "Promise Error": [
    //                 { command: "get_Liq_lms" }
    //             ],
    //             "{L10,PL,ER}": [
    //                 { command: "get_Li_lms" }
    //             ]
    //         }
    //     },
    //     stepper_motor_run_timed_L10: {
    //         promise_retry: false,
    //         service_retry: true,
    //         critical_retry: true,
    //         sw_promise: "{L10,F3,",
    //         responses: [
    //             "{L10,F3,CL}"
    //         ],
    //         wait_time: 45000,
    //         critical_retry_command: {
    //             "Promise Error": [
    //                 { command: "get_Liq_lms" }
    //             ]
    //         }
    //     },
    //     get_Liq_lms_L10: {
    //         promise_retry: true,
    //         service_retry: false,
    //         critical_retry: false,
    //         sw_promise: "{L10,LQS,",
    //         wait_time: 5000,
    //     },
    //     get_Li_lms_L10: {
    //         promise_retry: false,
    //         service_retry: false,
    //         critical_retry: false,
    //         sw_promise: "{L10,LQS,",
    //         wait_time: 1000,
    //     },
    // },

    // L1112: {
    //     stepper_motor_run_volume_L11: {
    //         promise_retry: false,
    //         service_retry: true,
    //         critical_retry: true,
    //         sw_promise: "{L11,PL,",
    //         wait_time: 50000,
    //         responses: [
    //             "{L11,PL,CL}"
    //         ],
    //         critical_retry_command: {
    //             "Promise Error": [
    //                 { command: "get_Liq_lms" }
    //             ],
    //             "{L11,PL,ER}": [
    //                 { command: "get_Li_lms" }
    //             ]
    //         }
    //     },
    //     stepper_motor_run_timed_L11: {
    //         promise_retry: false,
    //         service_retry: true,
    //         critical_retry: true,
    //         sw_promise: "{L11,F3,",
    //         responses: [
    //             "{L11,F3,CL}"
    //         ],
    //         wait_time: 45000,
    //         critical_retry_command: {
    //             "Promise Error": [
    //                 { command: "get_Liq_lms" }
    //             ]
    //         }
    //     },
    //     get_Liq_lms_L11: {
    //         promise_retry: true,
    //         service_retry: false,
    //         critical_retry: false,
    //         sw_promise: "{L11,LQS,",
    //         wait_time: 5000,
    //     },
    //     get_Li_lms_L11: {
    //         promise_retry: false,
    //         service_retry: false,
    //         critical_retry: false,
    //         sw_promise: "{L11,LQS,",
    //         wait_time: 1000,
    //     },

    //     stepper_motor_run_volume_L12: {
    //         promise_retry: false,
    //         service_retry: true,
    //         critical_retry: true,
    //         sw_promise: "{L12,PL,",
    //         wait_time: 50000,
    //         responses: [
    //             "{L12,PL,CL}"
    //         ],
    //         critical_retry_command: {
    //             "Promise Error": [
    //                 { command: "get_Liq_lms" }
    //             ],
    //             "{L12,PL,ER}": [
    //                 { command: "get_Li_lms" }
    //             ]
    //         }
    //     },
    //     stepper_motor_run_timed_L12: {
    //         promise_retry: false,
    //         service_retry: true,
    //         critical_retry: true,
    //         sw_promise: "{L12,F3,",
    //         responses: [
    //             "{L12,F3,CL}"
    //         ],
    //         wait_time: 45000,
    //         critical_retry_command: {
    //             "Promise Error": [
    //                 { command: "get_Liq_lms" }
    //             ]
    //         }
    //     },
    //     get_Liq_lms_L12: {
    //         promise_retry: true,
    //         service_retry: false,
    //         critical_retry: false,
    //         sw_promise: "{L12,LQS,",
    //         wait_time: 5000,
    //     },
    //     get_Li_lms_L12: {
    //         promise_retry: false,
    //         service_retry: false,
    //         critical_retry: false,
    //         sw_promise: "{L12,LQS,",
    //         wait_time: 1000,
    //     },
    // },    
};

module.exports = modules;