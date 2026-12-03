import { os } from '@orpc/server'
import * as z from 'zod'
import { DeleteAlertResponseSchema } from '../components'

export const postDeleteAlert = os
  .route({
    method: 'POST',
    path: '/DeleteAlert',
    description: 'Deletes an alert.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AlertArn: z
        .string()
        .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .max(256)
        .meta({ description: 'The ARN of the alert to delete.' }),
    }),
  )
  .output(DeleteAlertResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
