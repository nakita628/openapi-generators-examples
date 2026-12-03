import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ChangeDiscoverabilityRequestSchema,
  Example110Schema,
  Example111Schema,
  Example112Schema,
  ForgetpaireddeviceRequestSchema,
  PairwithSpeakerRequestSchema,
  ScanfordevicesRequestSchema,
} from '../components'

export const postBluetoothBond = os
  .route({
    method: 'POST',
    path: '/bluetooth/bond',
    tags: ['Bluetooth'],
    summary: 'Forget paired device',
    description:
      '*See note for Bluetooth under `/setup/bluetooth/status`*\n\n**For both parts**\n\nThis is to forget paired devices by mac address. Works for both kinds of devices (Part 1 and Part 2).',
  })
  .input(ForgetpaireddeviceRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBluetoothConnect = os
  .route({
    method: 'POST',
    path: '/bluetooth/connect',
    tags: ['Bluetooth'],
    summary: 'Pair with Speaker',
    description:
      '*See note for Bluetooth under `/setup/bluetooth/status`*\n\n**For Part 2 only**\n\nThis pairs with other bluetooth speakers by mac address.',
  })
  .input(PairwithSpeakerRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBluetoothDiscovery = os
  .route({
    method: 'POST',
    path: '/bluetooth/discovery',
    tags: ['Bluetooth'],
    summary: 'Change Discoverability',
    description:
      "*See note for Bluetooth under `/setup/bluetooth/status`*\n\n**For Part 1 only**\n\nThis enables/disables Home's bluetooth discovery and other devices can pair with Home (where Home acts as a speaker).",
  })
  .input(ChangeDiscoverabilityRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBluetoothGetBonded = os
  .route({
    method: 'GET',
    path: '/bluetooth/get_bonded',
    tags: ['Bluetooth'],
    summary: 'Get Paired Devices',
    description:
      "*See note for Bluetooth under `/setup/bluetooth/status`*\n\n**For both parts**\n\nThis gives a list of all paired or 'bonded' devices. The response field names are self-descriptive.",
  })
  .output(type(Example111Schema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBluetoothScan = os
  .route({
    method: 'POST',
    path: '/bluetooth/scan',
    tags: ['Bluetooth'],
    summary: 'Scan for devices',
    description:
      '*See note for Bluetooth under `/setup/bluetooth/status`*\n\n**For Part 2 only**\n\nThis initiates scan for other bluetooth speakers/devices. Scan results will be updated continuously for `timeout` seconds.  \nTo get the scan results, see /setup/bluetooth/scan_results.',
  })
  .input(ScanfordevicesRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBluetoothScanResults = os
  .route({
    method: 'GET',
    path: '/bluetooth/scan_results',
    tags: ['Bluetooth'],
    summary: 'Get Scan Results',
    description:
      '*See note for Bluetooth under `/setup/bluetooth/status`*\n\n**For Part 2 only**\n\nThis returns a list of all nearby bluetooth devices. While the Home app only shows speakers, this list contains all devices including TVs, mobiles, etc.\n\n`rssi` is signal strength, `name` is name, `mac_address` is mac address.  \n`device_class` and `device_type` are bluetooth codes.  \n\nThe Home app only lists those devices with `expected_profiles` > 0. Basically, the device should function as a speaker.',
  })
  .output(type(Example112Schema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBluetoothStatus = os
  .route({
    method: 'GET',
    path: '/bluetooth/status',
    tags: ['Bluetooth'],
    summary: 'Status',
    description:
      '> **There are 2 parts of Bluetooth.**\n>\n> *Part 1*: Devices like phones connect to Home and play audio through Home.  \n> For this, /setup/bluetooth/discovery is used to make Home discoverable. Then devices can connect to it as if Home is just another bluetooth speaker.\n>\n> *Part 2*: Bluetooth speakers connect to Home and Home plays audio through the speakers.\n> For this, /setup/bluetooth/scan and /setup/bluetooth/scan_results are used to connect to other speakers.\n>\n> The other endpoints are common for both parts.\n\n\n**For both parts**\n\nThis gives the status of all bluetooth things.\n- Not sure what `audio_mode` is.\n- `discovery_enabled` states whether Home is discoverable. (**Part 1**)\n- `connecting_devices` is a list of all media sources (like phones) connected to Home. (**Part 1**)\n- `scanning_enabled` states whether Home scanning for other bluetooth speakers/devices. (**Part 2**)\n- `connected_devices` is a list of all speakers connected to Home. (**Part 2**)',
  })
  .output(Example110Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
