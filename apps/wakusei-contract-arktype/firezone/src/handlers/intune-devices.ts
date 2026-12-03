import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIntuneDevicesId = os.getIntuneDevicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIntuneDevices = os.getIntuneDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
