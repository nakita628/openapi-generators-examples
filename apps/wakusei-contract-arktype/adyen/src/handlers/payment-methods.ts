import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPaymentMethods = os.postPaymentMethods.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentMethodsBalance = os.postPaymentMethodsBalance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
