import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postInternationalPayments = os.postInternationalPayments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInternationalPaymentsInternationalPaymentId =
  os.getInternationalPaymentsInternationalPaymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInternationalPaymentsInternationalPaymentIdPaymentDetails =
  os.getInternationalPaymentsInternationalPaymentIdPaymentDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
