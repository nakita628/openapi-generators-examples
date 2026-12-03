import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetMFADevice = os.getActionGetMFADevice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetMFADevice = os.postActionGetMFADevice.handler(async ({ input }) => { throw new Error('Not implemented') })
