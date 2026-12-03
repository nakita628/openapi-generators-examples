import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSentineloneDevices = os.getSentineloneDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSentineloneDevicesSentineloneAgent =
  os.getSentineloneDevicesSentineloneAgent.handler(async ({ input }) => { throw new Error('Not implemented') })
