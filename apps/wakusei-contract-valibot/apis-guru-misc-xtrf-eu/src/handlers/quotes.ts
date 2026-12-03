import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQuotesIds = os.getQuotesIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuotesQuoteId = os.getQuotesQuoteId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteQuotesQuoteId = os.deleteQuotesQuoteId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuotesQuoteIdConfirmationSend = os.postQuotesQuoteIdConfirmationSend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getQuotesQuoteIdCustomFields = os.getQuotesQuoteIdCustomFields.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putQuotesQuoteIdCustomFields = os.putQuotesQuoteIdCustomFields.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getQuotesQuoteIdDates = os.getQuotesQuoteIdDates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuotesQuoteIdFinance = os.getQuotesQuoteIdFinance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuotesQuoteIdFinancePayables = os.postQuotesQuoteIdFinancePayables.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putQuotesQuoteIdFinancePayablesPayableId =
  os.putQuotesQuoteIdFinancePayablesPayableId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteQuotesQuoteIdFinancePayablesPayableId =
  os.deleteQuotesQuoteIdFinancePayablesPayableId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuotesQuoteIdFinanceReceivables = os.postQuotesQuoteIdFinanceReceivables.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putQuotesQuoteIdFinanceReceivablesReceivableId =
  os.putQuotesQuoteIdFinanceReceivablesReceivableId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteQuotesQuoteIdFinanceReceivablesReceivableId =
  os.deleteQuotesQuoteIdFinanceReceivablesReceivableId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuotesQuoteIdInstructions = os.getQuotesQuoteIdInstructions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putQuotesQuoteIdInstructions = os.putQuotesQuoteIdInstructions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postQuotesQuoteIdLanguageCombinations =
  os.postQuotesQuoteIdLanguageCombinations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuotesQuoteIdStart = os.postQuotesQuoteIdStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuotesQuoteIdTasks = os.postQuotesQuoteIdTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
