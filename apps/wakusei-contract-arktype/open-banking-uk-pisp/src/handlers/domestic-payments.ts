import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDomesticPayments = os.postDomesticPayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDomesticPaymentsDomesticPaymentId = os.getDomesticPaymentsDomesticPaymentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDomesticPaymentsDomesticPaymentIdPaymentDetails =
  os.getDomesticPaymentsDomesticPaymentIdPaymentDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
