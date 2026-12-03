import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      token: type('string'),
      'fields?': TokenFieldsSchema,
      'webhooks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
  .input(type({ token: type('string'), 'fields?': MemberFieldsSchema }))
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
  .input(type({ token: type('string') }))
  .output(type(WebhookSchema).array())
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
    type({
      token: type('string'),
      'description?': type('string'),
      callbackURL: type('string.url'),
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
  .input(type({ token: type('string'), idWebhook: TrelloIDSchema }))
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
    type({
      token: type('string'),
      idWebhook: TrelloIDSchema,
      'description?': type('string'),
      'callbackURL?': type('string.url'),
      'idModel?': TrelloIDSchema,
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
  .input(type({ token: type('string'), idWebhook: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTokensToken = os
  .route({
    method: 'DELETE',
    path: '/tokens/{token}/',
    summary: 'Delete a Token',
    description: 'Delete a token.',
    successDescription: 'Success',
  })
  .input(type({ token: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
