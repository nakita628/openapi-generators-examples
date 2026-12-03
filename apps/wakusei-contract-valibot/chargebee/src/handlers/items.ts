import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getItems = os.getItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postItems = os.postItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postItemsItemIdDelete = os.postItemsItemIdDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getItemsItemId = os.getItemsItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postItemsItemId = os.postItemsItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getItemsItemIdAttachedItems = os.getItemsItemIdAttachedItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postItemsItemIdAttachedItems = os.postItemsItemIdAttachedItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getItemsItemIdItemEntitlements = os.getItemsItemIdItemEntitlements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postItemsItemIdItemEntitlements = os.postItemsItemIdItemEntitlements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
