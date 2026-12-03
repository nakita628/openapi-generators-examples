import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPayments = os.getPayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPayments = os.postPayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPaymentsLagoId = os.getPaymentsLagoId.handler(async ({ input }) => { throw new Error('Not implemented') })
