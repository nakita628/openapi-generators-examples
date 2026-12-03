import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV4Payees = os.getV4Payees.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4Payees = os.postV4Payees.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4PayeesBatchBatchId = os.getV4PayeesBatchBatchId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4PayeesDeltas = os.getV4PayeesDeltas.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4PayeesPayorsPayorIdInvitationStatus =
  os.getV4PayeesPayorsPayorIdInvitationStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4PayeesPayeeId = os.getV4PayeesPayeeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV4PayeesPayeeId = os.deleteV4PayeesPayeeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4PayeesPayeeIdInvite = os.postV4PayeesPayeeIdInvite.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4PayeesPayeeIdPayeeDetailsUpdate =
  os.postV4PayeesPayeeIdPayeeDetailsUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4PayeesPayeeIdRemoteIdUpdate = os.postV4PayeesPayeeIdRemoteIdUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4PaymentauditFundings = os.getV4PaymentauditFundings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4PaymentauditPayments = os.getV4PaymentauditPayments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4PaymentauditPaymentsPaymentId = os.getV4PaymentauditPaymentsPaymentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4PaymentauditPayoutStatistics = os.getV4PaymentauditPayoutStatistics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4PaymentauditPayouts = os.getV4PaymentauditPayouts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4PaymentauditPayoutsPayoutId = os.getV4PaymentauditPayoutsPayoutId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4PaymentauditTransactions = os.getV4PaymentauditTransactions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4PaymentsDeltas = os.getV4PaymentsDeltas.handler(async ({ input }) => { throw new Error('Not implemented') })
