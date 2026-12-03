import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2PaymentsAuthorizationsAuthorizationId =
  os.getV2PaymentsAuthorizationsAuthorizationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2PaymentsAuthorizationsAuthorizationIdCapture =
  os.postV2PaymentsAuthorizationsAuthorizationIdCapture.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2PaymentsAuthorizationsAuthorizationIdReauthorize =
  os.postV2PaymentsAuthorizationsAuthorizationIdReauthorize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2PaymentsAuthorizationsAuthorizationIdVoid =
  os.postV2PaymentsAuthorizationsAuthorizationIdVoid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2PaymentsCapturesCaptureId = os.getV2PaymentsCapturesCaptureId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2PaymentsCapturesCaptureIdRefund =
  os.postV2PaymentsCapturesCaptureIdRefund.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2PaymentsFindEligibleMethods = os.postV2PaymentsFindEligibleMethods.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2PaymentsRefundsRefundId = os.getV2PaymentsRefundsRefundId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
