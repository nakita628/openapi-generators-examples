import { os } from '@orpc/server'
import * as z from 'zod'

export const postActionWebhookFailuresIdRetry = os
  .route({
    method: 'POST',
    path: '/action_webhook_failures/{id}/retry',
    tags: ['action_webhook_failures'],
    summary: 'retry Action Webhook Failure',
    description: 'retry Action Webhook Failure',
    successStatus: 201,
    successDescription: 'The ActionWebhookFailures object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
