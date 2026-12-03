import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPaymentMethodsId = os.getPaymentMethodsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPaymentMethodsId = os.putPaymentMethodsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePaymentMethodsId = os.deletePaymentMethodsId.handler(async ({ input }) => { throw new Error('Not implemented') })
