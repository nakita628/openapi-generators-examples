import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsersId = os.getUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersId = os.putUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdAccounts = os.getUsersIdAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersIdAccounts = os.postUsersIdAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersIdAccounts = os.putUsersIdAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdAttachments = os.getUsersIdAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersIdAttachments = os.postUsersIdAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdBudget = os.getUsersIdBudget.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdBudgetSummary = os.getUsersIdBudgetSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdCategories = os.getUsersIdCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersIdCategories = os.postUsersIdCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdCategoryRules = os.getUsersIdCategoryRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdEvents = os.getUsersIdEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersIdForecastCache = os.deleteUsersIdForecastCache.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersIdInstitutions = os.getUsersIdInstitutions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersIdInstitutions = os.postUsersIdInstitutions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdLabels = os.getUsersIdLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdSavedSearches = os.getUsersIdSavedSearches.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdTransactionAccounts = os.getUsersIdTransactionAccounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersIdTransactions = os.getUsersIdTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdTrendAnalysis = os.getUsersIdTrendAnalysis.handler(async ({ input }) => { throw new Error('Not implemented') })
