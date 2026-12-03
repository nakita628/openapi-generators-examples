import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSantaDevices = os.getSantaDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSantaDevicesId = os.getSantaDevicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
