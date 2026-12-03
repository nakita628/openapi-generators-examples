import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postItemActivityList = os.postItemActivityList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postItemApplicationList = os.postItemApplicationList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postItemApplicationUnlink = os.postItemApplicationUnlink.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postItemApplicationScopesUpdate = os.postItemApplicationScopesUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postItemGet = os.postItemGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postItemRemove = os.postItemRemove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postItemProductsTerminate = os.postItemProductsTerminate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postItemWebhookUpdate = os.postItemWebhookUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postItemAccessTokenInvalidate = os.postItemAccessTokenInvalidate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postItemPublicTokenExchange = os.postItemPublicTokenExchange.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postItemPublicTokenCreate = os.postItemPublicTokenCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postItemImport = os.postItemImport.handler(async ({ input }) => { throw new Error('Not implemented') })
