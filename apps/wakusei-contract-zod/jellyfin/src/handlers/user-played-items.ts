import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUserPlayedItemsItemId = os.postUserPlayedItemsItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUserPlayedItemsItemId = os.deleteUserPlayedItemsItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
