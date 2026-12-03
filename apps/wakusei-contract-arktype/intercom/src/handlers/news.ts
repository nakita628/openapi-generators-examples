import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNewsNewsItems = os.getNewsNewsItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNewsNewsItems = os.postNewsNewsItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNewsNewsItemsNewsItemId = os.getNewsNewsItemsNewsItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putNewsNewsItemsNewsItemId = os.putNewsNewsItemsNewsItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteNewsNewsItemsNewsItemId = os.deleteNewsNewsItemsNewsItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNewsNewsfeedsNewsfeedIdItems = os.getNewsNewsfeedsNewsfeedIdItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNewsNewsfeeds = os.getNewsNewsfeeds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNewsNewsfeedsNewsfeedId = os.getNewsNewsfeedsNewsfeedId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
