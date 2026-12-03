import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPaymentAddrequest = os.postPaymentAddrequest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPaymentStateRequestId = os.getPaymentStateRequestId.handler(async ({ input }) => { throw new Error('Not implemented') })
