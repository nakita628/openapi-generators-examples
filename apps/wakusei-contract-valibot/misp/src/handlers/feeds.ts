import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFeeds = os.getFeeds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFeedsViewFeedId = os.getFeedsViewFeedId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFeedsAdd = os.postFeedsAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putFeedsEditFeedId = os.putFeedsEditFeedId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFeedsEnableFeedId = os.postFeedsEnableFeedId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFeedsDisableFeedId = os.postFeedsDisableFeedId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFeedsCacheFeedsCacheFeedsScope = os.postFeedsCacheFeedsCacheFeedsScope.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postFeedsFetchFromFeedFeedId = os.postFeedsFetchFromFeedFeedId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postFeedsFetchFromAllFeeds = os.postFeedsFetchFromAllFeeds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
