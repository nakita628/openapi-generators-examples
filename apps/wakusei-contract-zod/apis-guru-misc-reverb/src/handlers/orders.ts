import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrdersOrderIdFeedbackBuyer = os.getOrdersOrderIdFeedbackBuyer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOrdersOrderIdFeedbackBuyer = os.postOrdersOrderIdFeedbackBuyer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOrdersOrderIdFeedbackSeller = os.getOrdersOrderIdFeedbackSeller.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOrdersOrderIdFeedbackSeller = os.postOrdersOrderIdFeedbackSeller.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
