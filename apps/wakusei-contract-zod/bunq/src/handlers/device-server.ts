import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDeviceServer = os.getDeviceServer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDeviceServer = os.postDeviceServer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDeviceServerItemId = os.getDeviceServerItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
