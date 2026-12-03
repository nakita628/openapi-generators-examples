import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUntagMFADevice = os.getActionUntagMFADevice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionUntagMFADevice = os.postActionUntagMFADevice.handler(async ({ input }) => { throw new Error('Not implemented') })
