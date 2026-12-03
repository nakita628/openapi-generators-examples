import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeleteAlertResponseSchema } from '../components'

export const postDeleteAlert = os
  .route({
    method: 'POST',
    path: '/DeleteAlert',
    description: 'Deletes an alert.',
    successDescription: 'Success',
  })
  .input(
    type({
      AlertArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ARN of the alert to delete.'),
    }),
  )
  .output(DeleteAlertResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
