import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      webhookId: z
        .string()
        .regex(/\(\?s\).*/)
        .max(255),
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
    z.object({
      webhookId: z
        .string()
        .regex(/\(\?s\).*/)
        .max(255),
      branchName: z
        .string()
        .regex(/\(\?s\).\+/)
        .min(1)
        .max(255)
        .meta({ description: ' The name for a branch that is part of an Amplify app. ' })
        .exactOptional(),
      description: z
        .string()
        .regex(/\(\?s\).*/)
        .max(1000)
        .meta({ description: ' The description for a webhook. ' })
        .exactOptional(),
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
    z.object({
      webhookId: z
        .string()
        .regex(/\(\?s\).*/)
        .max(255),
    }),
  )
  .output(DeleteWebhookResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
