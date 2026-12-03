import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFeeds = os.getFeeds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFeeds = os.postFeeds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFeedsUuid = os.getFeedsUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putFeedsUuid = os.putFeedsUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFeedsUuid = os.deleteFeedsUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
