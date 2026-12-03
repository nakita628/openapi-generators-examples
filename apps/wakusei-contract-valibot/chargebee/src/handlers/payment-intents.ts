import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPaymentIntentsPaymentIntentId = os.getPaymentIntentsPaymentIntentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPaymentIntentsPaymentIntentId = os.postPaymentIntentsPaymentIntentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPaymentIntents = os.postPaymentIntents.handler(async ({ input }) => { throw new Error('Not implemented') })
