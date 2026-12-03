import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPublicLists = os.getPublicLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPublicSubscription = os.postPublicSubscription.handler(async ({ input }) => { throw new Error('Not implemented') })
