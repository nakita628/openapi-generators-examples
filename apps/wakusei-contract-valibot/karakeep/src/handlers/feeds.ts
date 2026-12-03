import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFeeds = os.getFeeds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFeeds = os.postFeeds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFeedsFeedId = os.getFeedsFeedId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFeedsFeedId = os.deleteFeedsFeedId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFeedsFeedId = os.patchFeedsFeedId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFeedsFeedIdFetch = os.postFeedsFeedIdFetch.handler(async ({ input }) => { throw new Error('Not implemented') })
