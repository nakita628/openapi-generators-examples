import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAttachedItemsAttachedItemId = os.getAttachedItemsAttachedItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAttachedItemsAttachedItemId = os.postAttachedItemsAttachedItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAttachedItemsAttachedItemIdDelete =
  os.postAttachedItemsAttachedItemIdDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
