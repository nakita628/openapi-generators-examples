import { os } from '@orpc/server'
import * as v from 'valibot'
import { ControlErrorResponseSchema, ControlResponseSchema } from '../components'

export const postControlFormat = os
  .route({
    method: 'POST',
    path: '/control/{format}',
    summary: 'Verify Control',
    description:
      'Control the progress of your Verify requests. To cancel an existing Verify request, or to trigger the next verification event:\n\n\n1. Send a Verify control request with the appropriate command (`cmd`) for what you want to achieve.\n\n2. Check the `status` in the response.\n\n\n*Note that this endpoint is available by `GET` request as well as `POST`.*',
  })
  .input(v.object({ format: v.picklist(['json', 'xml']) }))
  .output(v.union([ControlResponseSchema, ControlErrorResponseSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
