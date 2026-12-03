import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGrocerylist = os.getGrocerylist.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGrocerylist = os.deleteGrocerylist.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGrocerylistClearcheckedlines = os.postGrocerylistClearcheckedlines.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postGrocerylistDepartment = os.postGrocerylistDepartment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postGrocerylistItem = os.postGrocerylistItem.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putGrocerylistItemGuid = os.putGrocerylistItemGuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGrocerylistItemGuid = os.deleteGrocerylistItemGuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postGrocerylistLine = os.postGrocerylistLine.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGrocerylistRecipe = os.postGrocerylistRecipe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGrocerylistSync = os.postGrocerylistSync.handler(async ({ input }) => { throw new Error('Not implemented') })
