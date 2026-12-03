import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV3Payees = os.getV3Payees.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3Payees = os.postV3Payees.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3PayeesBatchBatchId = os.getV3PayeesBatchBatchId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3PayeesDeltas = os.getV3PayeesDeltas.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3PayeesPayorsPayorIdInvitationStatus =
  os.getV3PayeesPayorsPayorIdInvitationStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3PayeesPayeeId = os.getV3PayeesPayeeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV3PayeesPayeeId = os.deleteV3PayeesPayeeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3PayeesPayeeIdInvite = os.postV3PayeesPayeeIdInvite.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV3PayeesPayeeIdPayeeDetailsUpdate =
  os.postV3PayeesPayeeIdPayeeDetailsUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3PayeesPayeeIdRemoteIdUpdate = os.postV3PayeesPayeeIdRemoteIdUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3PaymentauditPayments = os.getV3PaymentauditPayments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3PaymentauditPaymentsPaymentId = os.getV3PaymentauditPaymentsPaymentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3PaymentauditPayouts = os.getV3PaymentauditPayouts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3PaymentauditPayoutsPayoutId = os.getV3PaymentauditPayoutsPayoutId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3PaymentauditTransactions = os.getV3PaymentauditTransactions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV3Payouts = os.postV3Payouts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3PayoutsPayoutId = os.getV3PayoutsPayoutId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3PayoutsPayoutId = os.postV3PayoutsPayoutId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV3PayoutsPayoutId = os.deleteV3PayoutsPayoutId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3PayoutsPayoutIdPayments = os.getV3PayoutsPayoutIdPayments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV3PayoutsPayoutIdQuote = os.postV3PayoutsPayoutIdQuote.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV3PayoutsPayoutIdSchedule = os.postV3PayoutsPayoutIdSchedule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV3PayoutsPayoutIdSchedule = os.deleteV3PayoutsPayoutIdSchedule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3SourceAccounts = os.getV3SourceAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3SourceAccountsSourceAccountId = os.getV3SourceAccountsSourceAccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV3SourceAccountsSourceAccountId =
  os.deleteV3SourceAccountsSourceAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3SourceAccountsSourceAccountIdFundingRequest =
  os.postV3SourceAccountsSourceAccountIdFundingRequest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3SourceAccountsSourceAccountIdNotifications =
  os.postV3SourceAccountsSourceAccountIdNotifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3SourceAccountsSourceAccountIdTransfers =
  os.postV3SourceAccountsSourceAccountIdTransfers.handler(async ({ input }) => { throw new Error('Not implemented') })
