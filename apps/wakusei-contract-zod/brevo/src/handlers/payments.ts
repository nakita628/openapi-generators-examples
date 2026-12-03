import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPaymentsRequests = os.postPaymentsRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPaymentsRequestsId = os.getPaymentsRequestsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePaymentsRequestsId = os.deletePaymentsRequestsId.handler(async ({ input }) => { throw new Error('Not implemented') })
