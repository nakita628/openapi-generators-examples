import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPaymentmethod = os.getPaymentmethod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPaymentmethodPaymentMethodNumber = os.getPaymentmethodPaymentMethodNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPaymentmethodPaymentMethodNumber = os.postPaymentmethodPaymentMethodNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
