import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTwilio = os.getTwilio.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTwilio = os.postTwilio.handler(async ({ input }) => { throw new Error('Not implemented') })
