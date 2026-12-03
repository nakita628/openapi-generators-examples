import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(
    type({
      webhookId: type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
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
    type({
      webhookId: type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'branchName?': type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(' The name for a branch that is part of an Amplify app. '),
      'description?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(' The description for a webhook. '),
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
  .input(
    type({
      webhookId: type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(DeleteWebhookResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
