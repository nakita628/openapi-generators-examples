import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
