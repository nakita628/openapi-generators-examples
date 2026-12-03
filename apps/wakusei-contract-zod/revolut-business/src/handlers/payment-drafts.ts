import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPaymentDrafts = os.getPaymentDrafts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentDrafts = os.postPaymentDrafts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPaymentDraftsPaymentDraftId = os.getPaymentDraftsPaymentDraftId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePaymentDraftsPaymentDraftId = os.deletePaymentDraftsPaymentDraftId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPaymentDraftsPaymentDraftId = os.patchPaymentDraftsPaymentDraftId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPaymentDraftsPaymentDraftIdPayments =
  os.postPaymentDraftsPaymentDraftIdPayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePaymentDraftsPaymentDraftIdPaymentsPaymentId =
  os.deletePaymentDraftsPaymentDraftIdPaymentsPaymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPaymentDraftsPaymentDraftIdPaymentsPaymentId =
  os.patchPaymentDraftsPaymentDraftIdPaymentsPaymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
