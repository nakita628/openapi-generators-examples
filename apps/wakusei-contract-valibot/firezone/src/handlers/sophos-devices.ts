import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSophosDevicesId = os.getSophosDevicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSophosDevices = os.getSophosDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
