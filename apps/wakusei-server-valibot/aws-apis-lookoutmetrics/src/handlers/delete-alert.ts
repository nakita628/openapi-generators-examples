import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeleteAlertResponseSchema } from '../components'

export const postDeleteAlert = os
  .route({
    method: 'POST',
    path: '/DeleteAlert',
    description: 'Deletes an alert.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AlertArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
        v.description('The ARN of the alert to delete.'),
      ),
    }),
  )
  .output(DeleteAlertResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
