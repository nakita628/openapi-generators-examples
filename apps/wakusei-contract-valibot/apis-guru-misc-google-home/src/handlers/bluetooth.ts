import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postBluetoothBond = os.postBluetoothBond.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBluetoothConnect = os.postBluetoothConnect.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBluetoothDiscovery = os.postBluetoothDiscovery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBluetoothGetBonded = os.getBluetoothGetBonded.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBluetoothScan = os.postBluetoothScan.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBluetoothScanResults = os.getBluetoothScanResults.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBluetoothStatus = os.getBluetoothStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
