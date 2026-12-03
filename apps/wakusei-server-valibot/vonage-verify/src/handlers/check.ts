import { os } from '@orpc/server'
import * as v from 'valibot'
import { CheckErrorResponseSchema, CheckResponseSchema } from '../components'

export const postCheckFormat = os
  .route({
    method: 'POST',
    path: '/check/{format}',
    summary: 'Verify Check',
    description:
      'Use Verify check to confirm that the PIN you received from your user matches the one sent by Vonage in your Verify request.\n\n1. Send the verification `code` that your user supplied, with the corresponding `request_id` from the Verify request.\n2. Check the `status` of the response to determine if the code the user supplied matches the one sent by Vonage.\n\n*Note that this endpoint is available by `GET` request as well as `POST`.*',
  })
  .input(v.object({ format: v.picklist(['json', 'xml']) }))
  .output(v.union([CheckResponseSchema, CheckErrorResponseSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
