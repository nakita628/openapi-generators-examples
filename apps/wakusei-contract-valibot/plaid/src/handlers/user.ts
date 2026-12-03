import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUserTransactionsRefresh = os.postUserTransactionsRefresh.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserFinancialDataRefresh = os.postUserFinancialDataRefresh.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserCreate = os.postUserCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserGet = os.postUserGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserIdentityRemove = os.postUserIdentityRemove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserUpdate = os.postUserUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserRemove = os.postUserRemove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserProductsTerminate = os.postUserProductsTerminate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserTransferLimitsGet = os.postUserTransferLimitsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserItemsGet = os.postUserItemsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserItemsAssociate = os.postUserItemsAssociate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserItemsRemove = os.postUserItemsRemove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserThirdPartyTokenCreate = os.postUserThirdPartyTokenCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserThirdPartyTokenRemove = os.postUserThirdPartyTokenRemove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
