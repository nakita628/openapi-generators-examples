import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPaymentMethods = os.getPaymentMethods.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentMethods = os.postPaymentMethods.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPaymentMethodsPaymentMethodId = os.getPaymentMethodsPaymentMethodId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePaymentMethodsPaymentMethodId = os.deletePaymentMethodsPaymentMethodId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPaymentMethodsPaymentMethodId = os.patchPaymentMethodsPaymentMethodId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
