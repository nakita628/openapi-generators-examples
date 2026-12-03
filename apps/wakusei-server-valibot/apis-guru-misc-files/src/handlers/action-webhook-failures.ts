import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
