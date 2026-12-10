import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMbusApi = os.getMbusApi.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMbusHat = os.getMbusHat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMbusHatOn = os.postMbusHatOn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMbusHatOff = os.postMbusHatOff.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMbusScanDeviceBaudrate = os.postMbusScanDeviceBaudrate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMbusGetDeviceBaudrateAddress = os.postMbusGetDeviceBaudrateAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMbusGetMultiDeviceBaudrateAddressMaxframes =
  os.postMbusGetMultiDeviceBaudrateAddressMaxframes.handler(async ({ input }) => { throw new Error('Not implemented') })
