import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStoredPaymentMethods = os.getStoredPaymentMethods.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStoredPaymentMethods = os.postStoredPaymentMethods.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteStoredPaymentMethodsStoredPaymentMethodId =
  os.deleteStoredPaymentMethodsStoredPaymentMethodId.handler(async ({ input }) => { throw new Error('Not implemented') })
