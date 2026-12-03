import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPayments = os.postPayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentsDetails = os.postPaymentsDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentsPaymentPspReferenceAmountUpdates =
  os.postPaymentsPaymentPspReferenceAmountUpdates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentsPaymentPspReferenceCancels =
  os.postPaymentsPaymentPspReferenceCancels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentsPaymentPspReferenceCaptures =
  os.postPaymentsPaymentPspReferenceCaptures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentsPaymentPspReferenceRefunds =
  os.postPaymentsPaymentPspReferenceRefunds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentsPaymentPspReferenceReversals =
  os.postPaymentsPaymentPspReferenceReversals.handler(async ({ input }) => { throw new Error('Not implemented') })
