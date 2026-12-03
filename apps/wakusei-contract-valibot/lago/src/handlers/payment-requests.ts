import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPaymentRequests = os.getPaymentRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentRequests = os.postPaymentRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPaymentRequestsLagoId = os.getPaymentRequestsLagoId.handler(async ({ input }) => { throw new Error('Not implemented') })
