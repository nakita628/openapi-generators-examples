import { os } from '@orpc/server'
import * as v from 'valibot'
import { RequestErrorResponseSchema, RequestResponseSchema } from '../components'

export const postPsd2Format = os
  .route({
    method: 'POST',
    path: '/psd2/{format}',
    summary: 'PSD2 (Payment Services Directive 2) Request',
    description:
      'Use Verify request to generate and send a PIN to your user to authorize a payment:\n1. Create a request to send a verification code to your user.\n2. Check the `status` field in the response to ensure that your request was successful (zero is success).\n3. Use the `request_id` field in the response for the Verify check.\n(Please note that XML format is not supported for the Payment Services Directive endpoint at this time.)',
  })
  .input(v.object({ format: v.picklist(['json', 'xml']) }))
  .output(v.union([RequestResponseSchema, RequestErrorResponseSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
