import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postGiftcards = os.postGiftcards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGiftcardsSearch = os.postGiftcardsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGiftcardsGiftCardID = os.getGiftcardsGiftCardID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGiftcardsGiftCardIDTransactions = os.getGiftcardsGiftCardIDTransactions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postGiftcardsGiftCardIDTransactions = os.postGiftcardsGiftCardIDTransactions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGiftcardsGiftCardIDTransactionsTransactionID =
  os.getGiftcardsGiftCardIDTransactionsTransactionID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGiftcardsGiftCardIDTransactionsTransactionIDAuthorization =
  os.getGiftcardsGiftCardIDTransactionsTransactionIDAuthorization.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGiftcardsGiftCardIDTransactionsTransactionIDCancellations =
  os.getGiftcardsGiftCardIDTransactionsTransactionIDCancellations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGiftcardsGiftCardIDTransactionsTransactionIDCancellations =
  os.postGiftcardsGiftCardIDTransactionsTransactionIDCancellations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGiftcardsGiftCardIDTransactionsTransactionIDSettlements =
  os.getGiftcardsGiftCardIDTransactionsTransactionIDSettlements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGiftcardsGiftCardIDTransactionsTransactionIDSettlements =
  os.postGiftcardsGiftCardIDTransactionsTransactionIDSettlements.handler(async ({ input }) => { throw new Error('Not implemented') })
