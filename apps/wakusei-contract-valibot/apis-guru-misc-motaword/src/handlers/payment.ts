import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPayment = os.getPayment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPayment = os.postPayment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentResetCorporatePaymentCode = os.postPaymentResetCorporatePaymentCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPaymentToggleCorporateAutoCharge = os.postPaymentToggleCorporateAutoCharge.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPaymentCardId = os.getPaymentCardId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePaymentCardIdDelete = os.deletePaymentCardIdDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPaymentCardIdResetPaymentCode = os.postPaymentCardIdResetPaymentCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
