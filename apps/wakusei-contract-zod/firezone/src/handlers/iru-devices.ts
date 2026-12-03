import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIruDevicesId = os.getIruDevicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIruDevices = os.getIruDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
