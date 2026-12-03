import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUserFavoriteItemsItemId = os.postUserFavoriteItemsItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUserFavoriteItemsItemId = os.deleteUserFavoriteItemsItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
