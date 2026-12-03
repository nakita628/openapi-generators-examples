import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPaymentServices = os.getPaymentServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPaymentServices = os.putPaymentServices.handler(async ({ input }) => { throw new Error('Not implemented') })
