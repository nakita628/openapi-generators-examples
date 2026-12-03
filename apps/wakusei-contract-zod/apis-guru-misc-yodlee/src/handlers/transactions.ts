import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTransactions = os.getTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTransactionsCategories = os.getTransactionsCategories.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransactionsCategories = os.postTransactionsCategories.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putTransactionsCategories = os.putTransactionsCategories.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTransactionsCategoriesRules = os.getTransactionsCategoriesRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransactionsCategoriesRules = os.postTransactionsCategoriesRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransactionsCategoriesRulesRuleId =
  os.postTransactionsCategoriesRulesRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTransactionsCategoriesRulesRuleId = os.putTransactionsCategoriesRulesRuleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTransactionsCategoriesRulesRuleId =
  os.deleteTransactionsCategoriesRulesRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTransactionsCategoriesTxnRules = os.getTransactionsCategoriesTxnRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTransactionsCategoriesCategoryId =
  os.deleteTransactionsCategoriesCategoryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTransactionsCount = os.getTransactionsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTransactionsTransactionId = os.putTransactionsTransactionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
