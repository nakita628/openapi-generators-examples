import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDevices = os.getDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDevices = os.postDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDevicesId = os.putDevicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDevicesId = os.deleteDevicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDevicesIdAccumulators = os.putDevicesIdAccumulators.handler(async ({ input }) => { throw new Error('Not implemented') })
