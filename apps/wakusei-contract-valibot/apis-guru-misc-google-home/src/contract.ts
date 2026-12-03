import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AccessibilityRequestSchema,
  AlarmVolumeRequestSchema,
  AppDeviceIDRequestSchema,
  ChangeDiscoverabilityRequestSchema,
  CheckReadyStatusRequestSchema,
  ConnecttoWiFiNetworkRequestSchema,
  DeleteAlarmsandTimersRequestSchema,
  Example110Schema,
  Example111Schema,
  Example112Schema,
  Example113Schema,
  Example114Schema,
  Example11Schema,
  Example12Schema,
  Example13Schema,
  Example14Schema,
  Example15Schema,
  Example16Schema,
  Example17Schema,
  Example18Schema,
  Example19Schema,
  Example1Schema,
  ForgetWiFiNetworkRequestSchema,
  ForgetpaireddeviceRequestSchema,
  GetcurrentstateSchema,
  GetcurrentvaluesSchema,
  GetvolumeSchema,
  NightModesettingsRequestSchema,
  PairwithSpeakerRequestSchema,
  RebootandFactoryResetRequestSchema,
  ScanfordevicesRequestSchema,
  SetEqualizerValuesRequestSchema,
  SetEurekaInfoRequestSchema,
  TestInternetDownloadSpeedRequestSchema,
} from './components'

export const contract = {
  getNOTICEHtmlGz: oc.route({
    method: 'GET',
    path: '/NOTICE.html.gz',
    tags: ['Static Files'],
    summary: 'Legal Notice',
    description: 'All licenses of programs used by Home.',
  }),
  postAssistantA11yMode: oc
    .route({
      method: 'POST',
      path: '/assistant/a11y_mode',
      tags: ['Assistant'],
      summary: 'Accessibility',
      description:
        "This controls Accessibility sounds. `hotword_enabled` is for 'Play start sound' and `endpoint_enabled` is for 'Play end sound'.  \nSending an empty-body POST request returns the current values.  \nEither of the fields or both can be sent and new values will be saved.",
    })
    .input(AccessibilityRequestSchema)
    .output(GetcurrentvaluesSchema),
  getAssistantAlarms: oc
    .route({
      method: 'GET',
      path: '/assistant/alarms',
      tags: ['Assistant'],
      summary: 'Get Alarms and Timers',
      description:
        'This gives a list of all active alarms and timers.\n\nBoth alarms and timers have `id`s which can be used to delete them. (There is no known way of creating/deleting yet). The value of `status` have different meanings for alarms and timers (given below).\n\nAlarms have `date_pattern` and `time_pattern` with day, month, year, hour, minute, second. `fire_time` is the same in unix time (milliseconds, not seconds).  \n`status` is 1 for set up and 2 for ringing.\n\nTimers have `original_duration` is the original duration.  \n`status` is 1 for set up and 3 for ringing.',
    })
    .output(Example18Schema),
  postAssistantAlarmsDelete: oc
    .route({
      method: 'POST',
      path: '/assistant/alarms/delete',
      tags: ['Assistant'],
      summary: 'Delete Alarms and Timers',
      description:
        'This deletes alarms and timers by their id.\n\n`ids` is a list of ids to be deleted. Sending invalid id still returns a 200 OK. The `/` in the ids have to be escaped like `\\/`.',
    })
    .input(DeleteAlarmsandTimersRequestSchema)
    .output(Example19Schema),
  postAssistantAlarmsVolume: oc
    .route({
      method: 'POST',
      path: '/assistant/alarms/volume',
      tags: ['Assistant'],
      summary: 'Alarm Volume',
      description:
        'This gets and sets alarms and timers volume.  \n**Note:** This is not the same as normal volume.\n\nVolume is a float number in [0, 1] where 0 is minimum and 1 is maximum.  \nSending an empty body gets the volume. Sending `volume` sets the volume.',
    })
    .input(AlarmVolumeRequestSchema)
    .output(GetvolumeSchema),
  postAssistantCheckReadyStatus: oc
    .route({
      method: 'POST',
      path: '/assistant/check_ready_status',
      tags: ['Device Info'],
      summary: 'Check Ready Status',
      description:
        '**Update:** This seems to have changed now and is no longer possible. The error is also new.\n\nSetting `play_ready_message` to true plays a welcome message on the device saying "Hi, I\'m your Google Assistant. I\'m here to help. To learn a few things you can do, continue in the Google Home app."',
    })
    .input(CheckReadyStatusRequestSchema)
    .output(Example13Schema),
  postAssistantNotifications: oc
    .route({
      method: 'POST',
      path: '/assistant/notifications',
      tags: ['Assistant'],
      summary: 'Do Not Disturb',
      description:
        'This is for the Do Not Disturb option. Sending an empty-body POST returns the current value. Sending a new value changes it.',
    })
    .output(GetcurrentstateSchema),
  postAssistantSetNightModeParams: oc
    .route({
      method: 'POST',
      path: '/assistant/set_night_mode_params',
      tags: ['Device Settings'],
      summary: 'Night Mode settings',
      description:
        'This sets night mode options.  \nTo view currently set values, use /setup/eureka_info.  \nIf `enabled` is set to false, night mode is disabled and the other values do not matter.  \n`led_brightness` and `volume` refer to the maximum LED Brightness and Volume that is set during night mode.  \n`demo_to_user` is always set to `true` so change in values will be visible in realtime (like brightness).  \n`windows`: A combination of `length_hours` and `start_hour` is used to define start and end times for night mode. In this example, night mode starts at 10 PM (22) and ends at 6 AM (8 hours later). `windows.days` is an array of days of week when night mode will be enabled. Example: 0->Sunday, 1-> Monday, ..., 6->Saturday.',
    })
    .input(NightModesettingsRequestSchema)
    .output(Example17Schema),
  postBluetoothBond: oc
    .route({
      method: 'POST',
      path: '/bluetooth/bond',
      tags: ['Bluetooth'],
      summary: 'Forget paired device',
      description:
        '*See note for Bluetooth under `/setup/bluetooth/status`*\n\n**For both parts**\n\nThis is to forget paired devices by mac address. Works for both kinds of devices (Part 1 and Part 2).',
    })
    .input(ForgetpaireddeviceRequestSchema),
  postBluetoothConnect: oc
    .route({
      method: 'POST',
      path: '/bluetooth/connect',
      tags: ['Bluetooth'],
      summary: 'Pair with Speaker',
      description:
        '*See note for Bluetooth under `/setup/bluetooth/status`*\n\n**For Part 2 only**\n\nThis pairs with other bluetooth speakers by mac address.',
    })
    .input(PairwithSpeakerRequestSchema),
  postBluetoothDiscovery: oc
    .route({
      method: 'POST',
      path: '/bluetooth/discovery',
      tags: ['Bluetooth'],
      summary: 'Change Discoverability',
      description:
        "*See note for Bluetooth under `/setup/bluetooth/status`*\n\n**For Part 1 only**\n\nThis enables/disables Home's bluetooth discovery and other devices can pair with Home (where Home acts as a speaker).",
    })
    .input(ChangeDiscoverabilityRequestSchema),
  getBluetoothGetBonded: oc
    .route({
      method: 'GET',
      path: '/bluetooth/get_bonded',
      tags: ['Bluetooth'],
      summary: 'Get Paired Devices',
      description:
        "*See note for Bluetooth under `/setup/bluetooth/status`*\n\n**For both parts**\n\nThis gives a list of all paired or 'bonded' devices. The response field names are self-descriptive.",
    })
    .output(v.array(Example111Schema)),
  postBluetoothScan: oc
    .route({
      method: 'POST',
      path: '/bluetooth/scan',
      tags: ['Bluetooth'],
      summary: 'Scan for devices',
      description:
        '*See note for Bluetooth under `/setup/bluetooth/status`*\n\n**For Part 2 only**\n\nThis initiates scan for other bluetooth speakers/devices. Scan results will be updated continuously for `timeout` seconds.  \nTo get the scan results, see /setup/bluetooth/scan_results.',
    })
    .input(ScanfordevicesRequestSchema),
  getBluetoothScanResults: oc
    .route({
      method: 'GET',
      path: '/bluetooth/scan_results',
      tags: ['Bluetooth'],
      summary: 'Get Scan Results',
      description:
        '*See note for Bluetooth under `/setup/bluetooth/status`*\n\n**For Part 2 only**\n\nThis returns a list of all nearby bluetooth devices. While the Home app only shows speakers, this list contains all devices including TVs, mobiles, etc.\n\n`rssi` is signal strength, `name` is name, `mac_address` is mac address.  \n`device_class` and `device_type` are bluetooth codes.  \n\nThe Home app only lists those devices with `expected_profiles` > 0. Basically, the device should function as a speaker.',
    })
    .output(v.array(Example112Schema)),
  getBluetoothStatus: oc
    .route({
      method: 'GET',
      path: '/bluetooth/status',
      tags: ['Bluetooth'],
      summary: 'Status',
      description:
        '> **There are 2 parts of Bluetooth.**\n>\n> *Part 1*: Devices like phones connect to Home and play audio through Home.  \n> For this, /setup/bluetooth/discovery is used to make Home discoverable. Then devices can connect to it as if Home is just another bluetooth speaker.\n>\n> *Part 2*: Bluetooth speakers connect to Home and Home plays audio through the speakers.\n> For this, /setup/bluetooth/scan and /setup/bluetooth/scan_results are used to connect to other speakers.\n>\n> The other endpoints are common for both parts.\n\n\n**For both parts**\n\nThis gives the status of all bluetooth things.\n- Not sure what `audio_mode` is.\n- `discovery_enabled` states whether Home is discoverable. (**Part 1**)\n- `connecting_devices` is a list of all media sources (like phones) connected to Home. (**Part 1**)\n- `scanning_enabled` states whether Home scanning for other bluetooth speakers/devices. (**Part 2**)\n- `connected_devices` is a list of all speakers connected to Home. (**Part 2**)',
    })
    .output(Example110Schema),
  getConfiguredNetworks: oc
    .route({
      method: 'GET',
      path: '/configured_networks',
      tags: ['Wifi'],
      summary: 'Get Saved Networks',
      description:
        'This gets a list of all saved Wi-Fi networks.\n\nEach network has `ssid`, `wpa_auth`, `wpa_cipher` and `wpa_id`.  \n`wpa_id` is an incrementing number used to identify a saved network.  \n#TODO: Add values for `wpa_auth` and `wpa_cipher`.',
    })
    .output(v.array(Example113Schema)),
  postConnectWifi: oc
    .route({
      method: 'POST',
      path: '/connect_wifi',
      tags: ['Wifi'],
      summary: 'Connect to Wi-Fi Network',
      description:
        '**Note:** Not sure how the password is encrypted. Might be using the public certificate from /setup/eureka_info. So this cannot be used as of now. If someone figures it out, please [create a new issue here](https://github.com/rithvikvibhu/GHLocalApi/issues/new).',
    })
    .input(ConnecttoWiFiNetworkRequestSchema),
  getEurekaInfo: oc
    .route({
      method: 'GET',
      path: '/eureka_info',
      tags: ['Device Info'],
      summary: 'Eureka Info',
      description:
        'This gives most of the device info. The GET parameter `param` is a comma separated list of json keys to fetch. Currently, these params are known: `version,audio,name,build_info,detail,device_info,net,wifi,setup,settings,opt_in,opencast,multizone,proxy,night_mode_params,user_eq,room_equalizer,sign,aogh,ultrasound,mesh`\n\nNested items can also be filtered using the dot notation. Example: `audio.digital`\n\nThe `options` GET parameter is always set to `detail` or `detail,sign`. `sign` signs the `nonce` and returns some value.\n\nThe `nonce` GET parameter is an integer value signed with needed (see `option` parameter above).',
    })
    .input(
      v.object({
        params: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'version,audio,name,build_info,detail,device_info,net,wifi,setup,settings,opt_in,opencast,multizone,proxy,night_mode_params,user_eq,room_equalizer,sign,aogh,ultrasound,mesh',
            ],
          }),
        ),
        options: v.pipe(v.string(), v.metadata({ examples: ['detail,sign'] })),
        nonce: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [1234512345] }),
        ),
      }),
    )
    .output(Example1Schema),
  postForgetWifi: oc
    .route({
      method: 'POST',
      path: '/forget_wifi',
      tags: ['Wifi'],
      summary: 'Forget Wi-Fi Network',
      description:
        'This is to forget a saved network by `wpa_id`. Get the `wpa_id` from /setup/configured_networks',
    })
    .input(ForgetWiFiNetworkRequestSchema),
  postGetAppDeviceId: oc
    .route({
      method: 'POST',
      path: '/get_app_device_id',
      tags: ['Device Info'],
      summary: 'App Device ID',
      description:
        'This gives "app device id", "certificate" and "signed data".  \nThe `app_id` in the request is mandatory and refers to Chromecast backdrop/screensaver app. It has to be set to `E8C28D3C`.  \n\nThe certificate is valid and issued by `Chromecast ICA 6 (Audio Assist), Google Inc`.\n\nNot sure what the other two are.',
    })
    .input(AppDeviceIDRequestSchema)
    .output(Example11Schema),
  getIconPng: oc.route({
    method: 'GET',
    path: '/icon.png',
    tags: ['Static Files'],
    summary: 'Chromecast Icon',
    description:
      "**Update:** This no longer exists. It's not useful, anyway.\n\nA redirect to `http://www.gstatic.com/eureka/images/eureka_device.png`",
  }),
  getOffer: oc
    .route({
      method: 'GET',
      path: '/offer',
      tags: ['Device Info'],
      summary: 'Offer',
      description:
        'This gives a token which is used by the Home app to get offers. The offers themselves are not stored on the device.  \nA new token is generated for every request.',
    })
    .output(Example12Schema),
  postReboot: oc
    .route({
      method: 'POST',
      path: '/reboot',
      tags: ['Device Settings'],
      summary: 'Reboot and Factory Reset',
      description:
        'This can simply reboot the device (`params: "now"`) or factory reset the device (`params: "fdr"`).',
    })
    .input(RebootandFactoryResetRequestSchema),
  getScanResults: oc
    .route({
      method: 'GET',
      path: '/scan_results',
      tags: ['Wifi'],
      summary: 'Get Wi-Fi Scan Results',
      description:
        'This gets a list of all nearby Wi-Fi access points.\n\nThe list only has the connected AP by default. Once a scan is triggered by `/setup/scan_wifi`, the whole list is cached for ~3 minutes. Then it will revert to returning only the connected AP again.',
    })
    .output(v.array(Example114Schema)),
  postScanWifi: oc.route({
    method: 'POST',
    path: '/scan_wifi',
    tags: ['Wifi'],
    summary: 'Scan for Networks',
    description:
      'This initiates scanning for Wi-Fi networks.\n\nThe results can be obtained with `/setup/scan_results` after triggering the scan with this request.',
  }),
  postSetEurekaInfo: oc
    .route({
      method: 'POST',
      path: '/set_eureka_info',
      tags: ['Device Settings'],
      summary: 'Set Eureka Info',
      description:
        'This can set custom values to some options.\n\nOnly fields to be modified need to be sent, not all. The example has some modifiable fields.\n\nTODO: List all modifiable fields.\n\nSending non-existant fields will still return a 200 OK, but they are not saved.',
    })
    .input(SetEurekaInfoRequestSchema),
  getSupportedLocales: oc
    .route({
      method: 'GET',
      path: '/supported_locales',
      tags: ['Device Info'],
      summary: 'Locales',
      description: 'Simply returns a list of all supported locales.',
    })
    .output(v.array(Example15Schema)),
  getSupportedTimezones: oc
    .route({
      method: 'GET',
      path: '/supported_timezones',
      tags: ['Device Info'],
      summary: 'Timezones',
      description: 'Simply returns a list of all supported timezones.',
    })
    .output(v.array(Example14Schema)),
  postTestInternetDownloadSpeed: oc
    .route({
      method: 'POST',
      path: '/test_internet_download_speed',
      tags: ['Device Info'],
      summary: 'Test Internet Download Speed',
      description:
        '**Update:** This seems to have been removed. Returns 404 Not Found.\n\nThis endpoint tests internet download speed. Any sample file URL can be provided.',
    })
    .input(TestInternetDownloadSpeedRequestSchema)
    .output(Example16Schema),
  postUserEqSetEqualizer: oc
    .route({
      method: 'POST',
      path: '/user_eq/set_equalizer',
      tags: ['Assistant'],
      summary: 'Set Equalizer Values',
      description:
        'This can only set new equalizer values. To get already set values, use /setup/eureka_info.\n\nThe body is mandatory. It can either contain `low_shelf` or `high_shelf` or both.\n\n`low_shelf.gain_db` and `high_shelf.gain_db` refer to **bass** and **treble** respectively.\n\nDefault values are 0 for both.  \nWhile the slider in the Home app only ranges from -6 to +6, they can be set to any integer like 50 or -100. These changes persist.',
    })
    .input(SetEqualizerValuesRequestSchema),
}
