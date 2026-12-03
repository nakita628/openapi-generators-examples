import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFeedsSubscriptionsFormat = os.getFeedsSubscriptionsFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFeedsVideoCommentsFormat = os.getFeedsVideoCommentsFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFeedsVideosFormat = os.getFeedsVideosFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
