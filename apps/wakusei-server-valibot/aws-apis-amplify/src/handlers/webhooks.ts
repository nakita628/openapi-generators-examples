import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DeleteWebhookResultSchema,
  GetWebhookResultSchema,
  UpdateWebhookResultSchema,
} from '../components'

export const getWebhooksWebhookId = os
  .route({
    method: 'GET',
    path: '/webhooks/{webhookId}',
    description: ' Returns the webhook information that corresponds to a specified webhook ID. ',
    successDescription: 'Success',
  })
  .input(v.object({ webhookId: v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(255)) }))
  .output(GetWebhookResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksWebhookId = os
  .route({
    method: 'POST',
    path: '/webhooks/{webhookId}',
    description: ' Updates a webhook. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      webhookId: v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(255)),
      branchName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/\(\?s\).\+/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(' The name for a branch that is part of an Amplify app. '),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(1000)),
          v.description(' The description for a webhook. '),
        ),
      ),
    }),
  )
  .output(UpdateWebhookResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksWebhookId = os
  .route({
    method: 'DELETE',
    path: '/webhooks/{webhookId}',
    description: ' Deletes a webhook. ',
    successDescription: 'Success',
  })
  .input(v.object({ webhookId: v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(255)) }))
  .output(DeleteWebhookResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
