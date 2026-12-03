import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPayments = os.getPayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPayments = os.postPayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPayments = os.putPayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPaymentsPaymentID = os.getPaymentsPaymentID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentsPaymentID = os.postPaymentsPaymentID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPaymentsPaymentIDHistory = os.getPaymentsPaymentIDHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPaymentsPaymentIDHistory = os.putPaymentsPaymentIDHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
