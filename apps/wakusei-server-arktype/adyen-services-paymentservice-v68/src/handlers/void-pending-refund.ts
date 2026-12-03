import { os } from '@orpc/server'
import { ModificationResultSchema, VoidPendingRefundRequestSchema } from '../components'

export const postVoidPendingRefund = os
  .route({
    method: 'POST',
    path: '/voidPendingRefund',
    tags: ['Modifications'],
    summary: 'Cancel an in-person refund',
    description:
      'This endpoint allows you to cancel an unreferenced refund request before it has been completed.\n\nIn your call, you can refer to the original refund request either by using the `tenderReference`, or the `pspReference`. We recommend implementing based on the `tenderReference`, as this is generated for both offline and online transactions.\n\nFor more information, refer to [Cancel an unreferenced refund](https://docs.adyen.com/point-of-sale/basic-tapi-integration/refund-payment/cancel-unreferenced).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(VoidPendingRefundRequestSchema)
  .output(ModificationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
