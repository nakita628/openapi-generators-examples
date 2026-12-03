import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUserIdForUsername = os.getUserIdForUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserUserId = os.getUserUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserUserIdArticles = os.getUserUserIdArticles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserUserIdFollowers = os.getUserUserIdFollowers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserUserIdFollowing = os.getUserUserIdFollowing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserUserIdInterests = os.getUserUserIdInterests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserUserIdLists = os.getUserUserIdLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserUserIdPublications = os.getUserUserIdPublications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserUserIdTopArticles = os.getUserUserIdTopArticles.handler(async ({ input }) => { throw new Error('Not implemented') })
