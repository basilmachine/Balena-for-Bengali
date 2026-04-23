const modules = {
  led: {
    label: "LED",
    ws_url: "ws://localhost:3003/ws",
    ping_url: "http://localhost:3001/REFL?command=set_color&station=1&color=1",
    ws_msg: "{REFX,LD,CL}",
    fns: [
      {
        label: "Set Color",
        url: "http://localhost:3001/REFL?command=set_color&station=1&color=1",
      }
    ]
  },
  refx1: {
    label: "Refx1",
    ws_url: "",
    ping_url: "http://localhost:3001/REF1?command=getR1LMLs",
    ws_msg: "{REF1,LMSL1,",
    fns: [
      {
        label: "Right Home",
        url: "http://localhost:3001/REF1?command=right_home_ref1&sp=1000",
      },
      {
        label: "Left Home",
        url: "http://localhost:3001/REF1?command=left_home_ref1&sp=1000",
      },
      {
        label: "Jog Right",
        url: "http://localhost:3001/REF1?command=jog_right_ref1&sp=2000",
      },
      {
        label: "Jog Left",
        url: "http://localhost:3001/REF1?command=jog_left_ref1&sp=2000",
      },
      {
        label: "Home",
        url: "http://localhost:3001/REF1?command=home_ref1&sp=2000",
      },
      {
        label: "Get LMSL",
        url: "http://localhost:3001/REF1?command=getR1LMLs",
      },
      {
        label: "Get LMSR",
        url: "http://localhost:3001/REF1?command=getR1LMRs",
      },
      {
        label: "Get IR",
        url: "http://localhost:3001/REF1?command=getR1IRs",
      }
    ],
  },
  refx2: {
    label: "Refx2",
    ws_url: "",
    ping_url: "http://localhost:3001/REF1?command=getR2LMLs",
    ws_msg: "{REF2,LMSL2,",
    fns: [
      {
        label: "Right Home",
        url: "http://localhost:3001/REF2?command=right_home_ref2&sp=1000",
      },
      {
        label: "Left Home",
        url: "http://localhost:3001/REF2?command=left_home_ref2&sp=1000",
      },
      {
        label: "Jog Right",
        url: "http://localhost:3001/REF2?command=jog_right_ref2&sp=2000",
      },
      {
        label: "Jog Left",
        url: "http://localhost:3001/REF2?command=jog_left_ref2&sp=2000",
      },
      {
        label: "Home",
        url: "http://localhost:3001/REF2?command=home_ref2&sp=2000",
      },
      {
        label: "Get LMSL",
        url: "http://localhost:3001/REF2?command=getR2LMLs",
      },
      {
        label: "Get LMSR",
        url: "http://localhost:3001/REF2?command=getR1LMRs",
      },
      {
        label: "Get IR",
        url: "http://localhost:3001/REF2?command=getR2IRs",
      }
    ],
  },
  blender1: {
    label: "Blender1",
    ws_url: "",
    ping_url: "http://localhost:3001/BL1?command=get_Ir_state",
    ws_msg: "{B1,LMSI,",
    fns: [
      {
        label: "Emergency stop",
        url: "http://localhost:3001/BL1?command=emergency_stop",
      },
      {
        label: "Blender Home",
        url: "http://localhost:3001/BL1?command=bgantry_home",
      },
      {
        label: "Blender Start",
        url: "http://localhost:3001/BL1?command=blender_start",
      },
      {
        label: "Blender Stop",
        url: "http://localhost:3001/BL1?command=blender_stop",
      },
      {
        label: "Blender Run Timed",
        url: "http://localhost:3001/BL1?command=blender_run_timed&time_ms=5000",
      },
      {
        label: "BGantry Jog Up",
        url: "http://localhost:3001/BL1?command=bgantry_jog_up&speed=200",
      },
      {
        label: "BGantry Jog Down",
        url: "http://localhost:3001/BL1?command=bgantry_jog_down&speed=150",
      },
      {
        label: "BGantry Go To With Steps",
        url: "http://localhost:3001/BL1?command=bgantry_goto_with_steps&given_position=0&speed=150&delay=500&steps=1",
      },
      {
        label: "BGantry Go To",
        url: "http://localhost:3001/BL1?command=bgantry_goto&given_position=120&speed=150",
      },
      {
        label: "BGantry Home",
        url: "http://localhost:3001/BL1?command=bgantry_home",
      },
      {
        label: "BGantry Clean",
        url: "http://localhost:3001/BL1?command=bgantry_clean",
      },
      {
        label: "Get LMS Home State",
        url: "http://localhost:3001/BL1?command=get_lmsHome_state",
      },
      {
        label: "Get LMS Clean State",
        url: "http://localhost:3001/BL1?command=get_lmsclean_state",
      },
      {
        label: "Get IR State",
        url: "http://localhost:3001/BL1?command=get_Ir_state",
      },
      {
        label: "Set Mode",
        url: "http://localhost:3001/BL1?command=set_mode&mode=0",
      },
      {
        label: "Get Enc Val",
        url: "http://localhost:3001/BL1?command=get_enc_val",
      }
    ],
  },
  cleaning1: {
    label: "Cleaning1",
    ws_url: "",
    ping_url: "http://localhost:3001/BL1?command=get_lmsup_state",
    ws_msg: "{B1,LMSU,",
    fns: [
      {
        label: "Pump Run Time",
        url: "http://localhost:3001/C1?command=pump_run_timed&time_ms=500",
      },
      {
        label: "Open Drain",
        url: "http://localhost:3001/C1?command=drain_open",
      },
      {
        label: "Close Drain",
        url: "http://localhost:3001/C1?command=drain_close",
      },
      {
        label: "Get LMS Up State",
        url: "http://localhost:3001/BL1?command=get_lmsup_state",
      },
      {
        label: "Get LMS Down State",
        url: "http://localhost:3001/BL1?command=get_lmsdown_state",
      }
    ]
  },
  blender2: {
    label: "Blender2",
    ws_url: "",
    ping_url: "http://localhost:3001/BL1=2?command=get_Ir_state",
    ws_msg: "{B2,LMSI,",
    fns: [
      {
        label: "Emergency stop",
        url: "http://localhost:3001/BL2?command=emergency_stop",
      },
      {
        label: "Blender Home",
        url: "http://localhost:3001/BL2?command=bgantry_home",
      },
      {
        label: "Blender Start",
        url: "http://localhost:3001/BL2?command=blender_start",
      },
      {
        label: "Blender Stop",
        url: "http://localhost:3001/BL2?command=blender_stop",
      },
      {
        label: "Blender Run Timed",
        url: "http://localhost:3001/BL2?command=blender_run_timed&time_ms=5000",
      },
      {
        label: "BGantry Jog Up",
        url: "http://localhost:3001/BL2?command=bgantry_jog_up&speed=200",
      },
      {
        label: "BGantry Jog Down",
        url: "http://localhost:3001/BL2?command=bgantry_jog_down&speed=150",
      },
      {
        label: "BGantry Go To With Steps",
        url: "http://localhost:3001/BL2?command=bgantry_goto_with_steps&given_position=0&speed=150&delay=500&steps=1",
      },
      {
        label: "BGantry Go To",
        url: "http://localhost:3001/BL2?command=bgantry_goto&given_position=120&speed=150",
      },
      {
        label: "BGantry Home",
        url: "http://localhost:3001/BL2?command=bgantry_home",
      },
      {
        label: "BGantry Clean",
        url: "http://localhost:3001/BL2?command=bgantry_clean",
      },
      {
        label: "Get LMS Home State",
        url: "http://localhost:3001/BL2?command=get_lmsHome_state",
      },
      {
        label: "Get LMS Clean State",
        url: "http://localhost:3001/BL2?command=get_lmsclean_state",
      },
      {
        label: "Get IR State",
        url: "http://localhost:3001/BL2?command=get_Ir_state",
      },
      {
        label: "Set Mode",
        url: "http://localhost:3001/BL2?command=set_mode&mode=0",
      },
      {
        label: "Get Enc Val",
        url: "http://localhost:3001/BL2?command=get_enc_val",
      }
    ],
  },
  cleaning2: {
    label: "Cleaning2",
    ws_url: "",
    ping_url: "http://localhost:3001/BL2?command=get_lmsup_state",
    ws_msg: "{B2,LMSU,",
    fns: [
      {
        label: "Pump Run Time",
        url: "http://localhost:3001/C2?command=pump_run_timed&time_ms=500",
      },
      {
        label: "Open Drain",
        url: "http://localhost:3001/C2?command=drain_open",
      },
      {
        label: "Close Drain",
        url: "http://localhost:3001/C2?command=drain_close",
      },
      {
        label: "Get LMS Up State",
        url: "http://localhost:3001/BL2?command=get_lmsup_state",
      },
      {
        label: "Get LMS Down State",
        url: "http://localhost:3001/BL2?command=get_lmsdown_state",
      }
    ]
  },
  l1: {
    label: "Liquid 1",
    ws_url: "",
    ping_url: "http://localhost:3001/L1?command=get_Liq_lms",
    ws_msg: "{L1,LQS,",
    fns: [
      {
        label: "Start",
        url: "http://localhost:3001/L1?command=stepper_motor_start_L1&speed=6000&direction=0",
      },
      {
        label: "Stop",
        url: "http://localhost:3001/L1?command=stepper_motor_stop_L1",
      },
      {
        label: "Run Timed",
        url: "http://localhost:3001/L1?command=stepper_motor_run_timed_L1&speed=6000&direction=0&duration=8000",
      },
      {
        label: "Run Timed Reverse",
        url: "http://localhost:3001/L1?command=stepper_motor_run_timed_rev_L1&speed=6000&direction=0&duration=8000&duration_r=500",
      },
      {
        label: "Run Volume",
        url: "http://localhost:3001/L1?command=stepper_motor_run_volume_L1&speed=6000&direction=0&duration=8000&steps=1",
      },
      {
        label: "Liquid LMS",
        url: "http://localhost:3001/L1?command=get_Liq_lms",
      }
    ],
  },
  l2: {
    label: "Liquid 2",
    ws_url: "",
    ping_url: "http://localhost:3001/L2?command=get_Liq_lms",
    ws_msg: "{L2,LQS,",
    fns: [
      {
        label: "Start",
        url: "http://localhost:3001/L2?command=stepper_motor_start_L2&speed=6000&direction=0",
      },
      {
        label: "Stop",
        url: "http://localhost:3001/L2?command=stepper_motor_stop_L2",
      },
      {
        label: "Run Timed",
        url: "http://localhost:3001/L2?command=stepper_motor_run_timed_L2&speed=6000&direction=0&duration=8000",
      },
      {
        label: "Run Timed Reverse",
        url: "http://localhost:3001/L2?command=stepper_motor_run_timed_rev_L2&speed=6000&direction=0&duration=8000&duration_r=500",
      },
      {
        label: "Run Volume",
        url: "http://localhost:3001/L2?command=stepper_motor_run_volume_L2&speed=6000&direction=0&duration=8000&steps=1",
      },
      {
        label: "Liquid LMS",
        url: "http://localhost:3001/L2?command=get_Liq_lms",
      }
    ],
  },
  L3: {
    label: "Liquid 3",
    ws_url: "",
    ping_url: "http://localhost:3001/L3?command=get_Liq_lms",
    ws_msg: "{L4,LQS,",
    fns: [
      {
        label: "Start",
        url: "http://localhost:3001/L3?command=stepper_motor_start_L3&speed=6000&direction=0",
      },
      {
        label: "Stop",
        url: "http://localhost:3001/L3?command=stepper_motor_stop_L3",
      },
      {
        label: "Run Timed",
        url: "http://localhost:3001/L3?command=stepper_motor_run_timed_L3&speed=6000&direction=0&duration=8000",
      },
      {
        label: "Run Timed Reverse",
        url: "http://localhost:3001/L3?command=stepper_motor_run_timed_rev_L3&speed=6000&direction=0&duration=8000&duration_r=500",
      },
      {
        label: "Run Volume",
        url: "http://localhost:3001/L3?command=stepper_motor_run_volume_L3&speed=6000&direction=0&duration=8000&steps=1",
      },
      {
        label: "Liquid LMS",
        url: "http://localhost:3001/L3?command=get_Liq_lms",
      },
    ],
  },
  l4: {
    label: "Liquid 4",
    ws_url: "",
    ping_url: "http://localhost:3001/L4?command=get_Liq_lms",
    ws_msg: "{L4,LQS,",
    fns: [
      {
        label: "Start",
        url: "http://localhost:3001/L4?command=stepper_motor_start_L4&speed=6000&direction=0",
      },
      {
        label: "Stop",
        url: "http://localhost:3001/L4?command=stepper_motor_stop_L4",
      },
      {
        label: "Run Timed",
        url: "http://localhost:3001/L4?command=stepper_motor_run_timed_L4&speed=6000&direction=0&duration=8000",
      },
      {
        label: "Run Timed Reverse",
        url: "http://localhost:3001/L4?command=stepper_motor_run_timed_rev_L4&speed=6000&direction=0&duration=8000&duration_r=500",
      },
      {
        label: "Run Volume",
        url: "http://localhost:3001/L4?command=stepper_motor_run_volume_L4&speed=6000&direction=0&duration=8000&steps=1",
      },
      {
        label: "Liquid LMS",
        url: "http://localhost:3001/L4?command=get_Liq_lms",
      }
    ],
  },
  l5: {
    label: "Liquid 5",
    ws_url: "",
    ping_url: "http://localhost:3001/L5?command=get_Liq_lms",
    ws_msg: "{L4,LQS,",
    fns: [
      {
        label: "Start",
        url: "http://localhost:3001/L5?command=stepper_motor_start_L5&speed=6000&direction=0",
      },
      {
        label: "Stop",
        url: "http://localhost:3001/L5?command=stepper_motor_stop_L5",
      },
      {
        label: "Run Timed",
        url: "http://localhost:3001/L5?command=stepper_motor_run_timed_L5&speed=6000&direction=0&duration=8000",
      },
      {
        label: "Run Timed Reverse",
        url: "http://localhost:3001/L5?command=stepper_motor_run_timed_rev_L5&speed=6000&direction=0&duration=8000&duration_r=500",
      },
      {
        label: "Run Volume",
        url: "http://localhost:3001/L5?command=stepper_motor_run_volume_L5&speed=6000&direction=0&duration=8000&steps=1",
      },
      {
        label: "Liquid LMS",
        url: "http://localhost:3001/L5?command=get_Liq_lms",
      }
    ],
  },
  l6: {
    label: "Liquid 6",
    ws_url: "",
    ping_url: "http://localhost:3001/L6?command=get_Liq_lms",
    ws_msg: "{L6,LQS,",
    fns: [
      {
        label: "Start",
        url: "http://localhost:3001/L6?command=stepper_motor_start_L6&speed=4000&direction=0",
      },
      {
        label: "Stop",
        url: "http://localhost:3001/L6?command=stepper_motor_stop_L6",
      },
      {
        label: "Run Timed",
        url: "http://localhost:3001/L6?command=stepper_motor_run_timed&speed=4000&direction=0&duration=8000",
      },
      {
        label: "Run Timed Reverse",
        url: "http://localhost:3001/L6?command=stepper_motor_run_timed_rev_L6&speed=6000&direction=0&duration=8000&duration_r=500",
      },
      {
        label: "Run Volume",
        url: "http://localhost:3001/L6?command=stepper_motor_run_volume_L6&speed=6000&direction=0&duration=8000&steps=1",
      },
      {
        label: "Liquid LMS",
        url: "http://localhost:3001/L6?command=get_Liq_lms",
      }
    ],
  },
  l7: {
    label: "Liquid 7",
    ws_url: "",
    ping_url: "http://localhost:3001/L1?command=get_Liq_lms",
    ws_msg: "{L1,LQS,",
    fns: [
      {
        label: "Start",
        url: "http://localhost:3001/L1?command=stepper_motor_start_L7&speed=6000&direction=0",
      },
      {
        label: "Stop",
        url: "http://localhost:3001/L1?command=stepper_motor_stop_L7",
      },
      {
        label: "Run Timed",
        url: "http://localhost:3001/L1?command=stepper_motor_run_timed_L7&speed=6000&direction=0&duration=8000",
      },
      {
        label: "Run Timed Reverse",
        url: "http://localhost:3001/L1?command=stepper_motor_run_timed_rev_L7&speed=6000&direction=0&duration=8000&duration_r=500",
      },
      {
        label: "Run Volume",
        url: "http://localhost:3001/L1?command=stepper_motor_run_volume_L7&speed=6000&direction=0&duration=8000&steps=1",
      },
      {
        label: "Liquid LMS",
        url: "http://localhost:3001/L1?command=get_Liq_lms",
      }
    ],
  },
  l8: {
    label: "Liquid 8",
    ws_url: "",
    ping_url: "http://localhost:3001/L8?command=get_Liq_lms",
    ws_msg: "{L8,LQS,",
    fns: [
      {
        label: "Start",
        url: "http://localhost:3001/L8?command=stepper_motor_start_L8&speed=6000&direction=0",
      },
      {
        label: "Stop",
        url: "http://localhost:3001/L8?command=stepper_motor_stop_L8",
      },
      {
        label: "Run Timed",
        url: "http://localhost:3001/L8?command=stepper_motor_run_time_L8&speed=6000&direction=0&duration=8000",
      },
      {
        label: "Run Timed Reverse",
        url: "http://localhost:3001/L8?command=stepper_motor_run_timed_rev_L8&speed=6000&direction=0&duration=8000&duration_r=500",
      },
      {
        label: "Run Volume",
        url: "http://localhost:3001/L8?command=stepper_motor_run_volume_L8&speed=6000&direction=0&duration=8000&steps=1",
      },
      {
        label: "Liquid LMS",
        url: "http://localhost:3001/L8?command=get_Liq_lms",
      }
    ],
  },
  l9: {
    label: "Liquid 9",
    ws_url: "",
    ping_url: "http://localhost:3001/L9?command=get_Liq_lms",
    ws_msg: "{L11,LQS,",
    fns: [
      {
        label: "Start",
        url: "http://localhost:3001/L9?command=stepper_motor_start_L9&speed=6000&direction=0",
      },
      {
        label: "Stop",
        url: "http://localhost:3001/L9?command=stepper_motor_stop_L9",
      },
      {
        label: "Run Timed",
        url: "http://localhost:3001/L9?command=stepper_motor_run_timed_L9&speed=6000&direction=0&duration=8000",
      },
      {
        label: "Run Timed Reverse",
        url: "http://localhost:3001/L9?command=stepper_motor_run_timed_rev_L9&speed=6000&direction=0&duration=8000&duration_r=500",
      },
      {
        label: "Run Volume",
        url: "http://localhost:3001/L9?command=stepper_motor_run_volume_L9&speed=6000&direction=0&duration=8000&steps=1",
      },
      {
        label: "Liquid LMS",
        url: "http://localhost:3001/L9?command=get_Liq_lms",
      }
    ],
  },
  l10: {
    label: "Liquid 10",
    ws_url: "",
    ping_url: "http://localhost:3001/L11?command=get_Liq_lms",
    ws_msg: "{L11,LQS,",
    fns: [
      {
        label: "Start",
        url: "http://localhost:3001/L11?command=stepper_motor_start_L10&speed=6000&direction=0",
      },
      {
        label: "Stop",
        url: "http://localhost:3001/L11?command=stepper_motor_stop_L10",
      },
      {
        label: "Run Timed",
        url: "http://localhost:3001/L11?command=stepper_motor_run_timed_L10&speed=6000&direction=0&duration=8000",
      },
      {
        label: "Run Timed Reverse",
        url: "http://localhost:3001/L11?command=stepper_motor_run_timed_rev_L10&speed=6000&direction=0&duration=8000&duration_r=500",
      },
      {
        label: "Run Volume",
        url: "http://localhost:3001/L11?command=stepper_motor_run_volume_L10&speed=6000&direction=0&duration=8000&steps=1",
      },
      {
        label: "Liquid LMS",
        url: "http://localhost:3001/L11?command=get_Liq_lms",
      }
    ],
  },
  l11: {
    label: "Liquid 11",
    ws_url: "",
    ping_url: "http://localhost:3001/L11?command=get_Liq_lms",
    ws_msg: "{L11,LQS,",
    fns: [
      {
        label: "Start",
        url: "http://localhost:3001/L11?command=stepper_motor_start_L11&speed=6000&direction=0",
      },
      {
        label: "Stop",
        url: "http://localhost:3001/L11?command=stepper_motor_stop_L11",
      },
      {
        label: "Run Timed",
        url: "http://localhost:3001/L11?command=stepper_motor_run_timed_L11&speed=6000&direction=0&duration=8000",
      },
      {
        label: "Run Timed Reverse",
        url: "http://localhost:3001/L11?command=stepper_motor_run_timed_rev_L11&speed=6000&direction=0&duration=8000&duration_r=500",
      },
      {
        label: "Run Volume",
        url: "http://localhost:3001/L11?command=stepper_motor_run_volume_L11&speed=6000&direction=0&duration=8000&steps=1",
      },
      {
        label: "Liquid LMS",
        url: "http://localhost:3001/L11?command=get_Liq_lms",
      }
    ],
  },
  l12: {
    label: "Liquid 12",
    ws_url: "",
    ping_url: "http://localhost:3001/L12?command=get_Liq_lms",
    ws_msg: "{L12,LQS,",
    fns: [
      {
        label: "Start",
        url: "http://localhost:3001/L12?command=stepper_motor_start_L12&speed=4000&direction=0",
      },
      {
        label: "Stop",
        url: "http://localhost:3001/L12?command=stepper_motor_stop_L12",
      },
      {
        label: "Run Timed",
        url: "http://localhost:3001/L12?command=stepper_motor_run_timed_L12&speed=4000&direction=0&duration=8000",
      },
      {
        label: "Run Timed Reverse",
        url: "http://localhost:3001/L12?command=stepper_motor_run_timed_rev_L12&speed=6000&direction=0&duration=8000&duration_r=500",
      },
      {
        label: "Run Volume",
        url: "http://localhost:3001/L12?command=stepper_motor_run_volume_L12&speed=6000&direction=0&duration=8000&steps=1",
      },
      {
        label: "Liquid LMS",
        url: "http://localhost:3001/L12?command=get_Liq_lms",
      }
    ],
  }
};

module.exports = { modules };
