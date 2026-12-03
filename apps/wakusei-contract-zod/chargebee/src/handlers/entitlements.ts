import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEntitlements = os.getEntitlements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEntitlements = os.postEntitlements.handler(async ({ input }) => { throw new Error('Not implemented') })
