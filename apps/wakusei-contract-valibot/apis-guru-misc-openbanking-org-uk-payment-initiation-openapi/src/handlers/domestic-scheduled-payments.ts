import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDomesticScheduledPayments = os.postDomesticScheduledPayments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDomesticScheduledPaymentsDomesticScheduledPaymentId =
  os.getDomesticScheduledPaymentsDomesticScheduledPaymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetails =
  os.getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetails.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
