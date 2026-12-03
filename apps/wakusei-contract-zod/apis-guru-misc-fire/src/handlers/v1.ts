import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Accounts = os.getV1Accounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Accounts = os.postV1Accounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccountsIcan = os.getV1AccountsIcan.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccountsIcanTransactions = os.getV1AccountsIcanTransactions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AccountsIcanTransactionsFilter = os.getV1AccountsIcanTransactionsFilter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1Apps = os.postV1Apps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AppsAccesstokens = os.postV1AppsAccesstokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Aspsps = os.getV1Aspsps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Batches = os.getV1Batches.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Batches = os.postV1Batches.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BatchesBatchUuid = os.getV1BatchesBatchUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1BatchesBatchUuid = os.putV1BatchesBatchUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1BatchesBatchUuid = os.deleteV1BatchesBatchUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BatchesBatchUuidApprovals = os.getV1BatchesBatchUuidApprovals.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BatchesBatchUuidBanktransfers = os.getV1BatchesBatchUuidBanktransfers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BatchesBatchUuidBanktransfers = os.postV1BatchesBatchUuidBanktransfers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1BatchesBatchUuidBanktransfersItemUuid =
  os.deleteV1BatchesBatchUuidBanktransfersItemUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BatchesBatchUuidInternaltransfers =
  os.getV1BatchesBatchUuidInternaltransfers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1BatchesBatchUuidInternaltransfers =
  os.postV1BatchesBatchUuidInternaltransfers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1BatchesBatchUuidInternaltransfersItemUuid =
  os.deleteV1BatchesBatchUuidInternaltransfersItemUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Cards = os.getV1Cards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Cards = os.postV1Cards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CardsCardIdBlock = os.postV1CardsCardIdBlock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CardsCardIdTransactions = os.getV1CardsCardIdTransactions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1CardsCardIdUnblock = os.postV1CardsCardIdUnblock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Directdebits = os.getV1Directdebits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DirectdebitsDirectDebitUuid = os.getV1DirectdebitsDirectDebitUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DirectdebitsDirectDebitUuidReject =
  os.postV1DirectdebitsDirectDebitUuidReject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Mandates = os.getV1Mandates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1MandatesMandateUuid = os.getV1MandatesMandateUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1MandatesMandateUuid = os.postV1MandatesMandateUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1MandatesMandateUuidActivate = os.postV1MandatesMandateUuidActivate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1MandatesMandateUuidCancel = os.postV1MandatesMandateUuidCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Payees = os.getV1Payees.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Paymentrequests = os.postV1Paymentrequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PaymentsPaymentUuid = os.getV1PaymentsPaymentUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1UserUserId = os.getV1UserUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Users = os.getV1Users.handler(async ({ input }) => { throw new Error('Not implemented') })
