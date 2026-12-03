import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDeviceItemId = os.getDeviceItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDevice = os.getDevice.handler(async ({ input }) => { throw new Error('Not implemented') })
