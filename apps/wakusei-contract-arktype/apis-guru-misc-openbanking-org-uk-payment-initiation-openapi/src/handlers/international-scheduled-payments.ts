import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postInternationalScheduledPayments = os.postInternationalScheduledPayments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInternationalScheduledPaymentsInternationalScheduledPaymentId =
  os.getInternationalScheduledPaymentsInternationalScheduledPaymentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetails =
  os.getInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetails.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
