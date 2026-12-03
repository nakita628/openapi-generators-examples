import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDomesticStandingOrders = os.postDomesticStandingOrders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDomesticStandingOrdersDomesticStandingOrderId =
  os.getDomesticStandingOrdersDomesticStandingOrderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetails =
  os.getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
