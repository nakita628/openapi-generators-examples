import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionTagMFADevice = os.getActionTagMFADevice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionTagMFADevice = os.postActionTagMFADevice.handler(async ({ input }) => { throw new Error('Not implemented') })
