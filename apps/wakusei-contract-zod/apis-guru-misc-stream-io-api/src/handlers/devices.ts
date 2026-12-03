import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDevices = os.getDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDevices = os.postDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDevices = os.deleteDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
