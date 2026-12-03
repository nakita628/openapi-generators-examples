import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postInternationalStandingOrders = os.postInternationalStandingOrders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInternationalStandingOrdersInternationalStandingOrderPaymentId =
  os.getInternationalStandingOrdersInternationalStandingOrderPaymentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetails =
  os.getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetails.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
