import { os } from '@orpc/server'
import * as v from 'valibot'
import { RequestErrorResponseSchema, RequestResponseSchema } from '../components'

export const postFormat = os
  .route({
    method: 'POST',
    path: '/{format}',
    tags: ['Requests'],
    summary: 'Request a Verification',
    description:
      'Use Verify request to generate and send a PIN to your user:\n\n1. Create a request to send a verification code to your user.\n\n2. Check the `status` field in the response to ensure that your request was successful (zero is success).\n\n3. Use the `request_id` field in the response for the Verify check.\n\n*Note that this endpoint is available by `GET` request as well as `POST`.*',
  })
  .input(v.object({ format: v.picklist(['json', 'xml']) }))
  .output(v.union([RequestResponseSchema, RequestErrorResponseSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
