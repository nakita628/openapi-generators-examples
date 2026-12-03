import { os } from '@orpc/server'
import * as z from 'zod'
import {
  MemberFieldsSchema,
  MemberSchema,
  TokenFieldsSchema,
  TokenSchema,
  TrelloIDSchema,
  WebhookSchema,
} from '../components'

export const getTokensToken = os
  .route({
    method: 'GET',
    path: '/tokens/{token}',
    summary: 'Get a Token',
    description: 'Retrieve information about a token.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      token: z.string(),
      fields: TokenFieldsSchema.default('all').exactOptional(),
      webhooks: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTokensTokenMember = os
  .route({
    method: 'GET',
    path: '/tokens/{token}/member',
    summary: "Get Token's Member",
    description: "Retrieve information about a token's owner by token.",
    successDescription: 'Success',
  })
  .input(z.object({ token: z.string(), fields: MemberFieldsSchema.default('all').exactOptional() }))
  .output(MemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTokensTokenWebhooks = os
  .route({
    method: 'GET',
    path: '/tokens/{token}/webhooks',
    summary: 'Get Webhooks for Token',
    description: 'Retrieve all webhooks created with a Token.',
    successDescription: 'Success',
  })
  .input(z.object({ token: z.string() }))
  .output(z.array(WebhookSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTokensTokenWebhooks = os
  .route({
    method: 'POST',
    path: '/tokens/{token}/webhooks',
    summary: 'Create Webhooks for Token',
    description: 'Create a new webhook for a Token.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      token: z.string(),
      description: z.string().exactOptional(),
      callbackURL: z.url(),
      idModel: TrelloIDSchema,
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTokensTokenWebhooksIdWebhook = os
  .route({
    method: 'GET',
    path: '/tokens/{token}/webhooks/{idWebhook}',
    summary: 'Get a Webhook belonging to a Token',
    description: 'Retrieve a webhook created with a Token.',
    successDescription: 'Success',
  })
  .input(z.object({ token: z.string(), idWebhook: TrelloIDSchema }))
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTokensTokenWebhooksIdWebhook = os
  .route({
    method: 'PUT',
    path: '/tokens/{token}/webhooks/{idWebhook}',
    summary: 'Update a Webhook created by Token',
    description: 'Update a Webhook created by Token',
    successDescription: 'Success',
  })
  .input(
    z.object({
      token: z.string(),
      idWebhook: TrelloIDSchema,
      description: z.string().exactOptional(),
      callbackURL: z.url().exactOptional(),
      idModel: TrelloIDSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTokensTokenWebhooksIdWebhook = os
  .route({
    method: 'DELETE',
    path: '/tokens/{token}/webhooks/{idWebhook}',
    summary: 'Delete a Webhook created by Token',
    description: 'Delete a webhook created with given token.',
    successDescription: 'Success',
  })
  .input(z.object({ token: z.string(), idWebhook: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTokensToken = os
  .route({
    method: 'DELETE',
    path: '/tokens/{token}/',
    summary: 'Delete a Token',
    description: 'Delete a token.',
    successDescription: 'Success',
  })
  .input(z.object({ token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
