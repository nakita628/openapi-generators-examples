import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postFilePayments = os.postFilePayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFilePaymentsFilePaymentId = os.getFilePaymentsFilePaymentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFilePaymentsFilePaymentIdPaymentDetails =
  os.getFilePaymentsFilePaymentIdPaymentDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFilePaymentsFilePaymentIdReportFile =
  os.getFilePaymentsFilePaymentIdReportFile.handler(async ({ input }) => { throw new Error('Not implemented') })
