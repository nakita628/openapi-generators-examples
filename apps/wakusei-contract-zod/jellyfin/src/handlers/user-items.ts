import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUserItemsItemIdUserData = os.getUserItemsItemIdUserData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserItemsItemIdUserData = os.postUserItemsItemIdUserData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserItemsResume = os.getUserItemsResume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserItemsItemIdRating = os.postUserItemsItemIdRating.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUserItemsItemIdRating = os.deleteUserItemsItemIdRating.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
