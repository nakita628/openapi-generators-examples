import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDevices = os.getDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDevices = os.deleteDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDevicesInfo = os.getDevicesInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDevicesOptions = os.getDevicesOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDevicesOptions = os.postDevicesOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
