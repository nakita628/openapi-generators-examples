import { os } from '@orpc/server'
import { type } from 'arktype'
import { IncomingWebhookSchema, WebHookSchema } from '../components'

export const getWebhooks = os
  .route({
    method: 'GET',
    path: '/webhooks',
    tags: ['Outgoing Webhooks'],
    summary: 'Gets a list of webHooks',
    description:
      'Gets the list of webHooks registered for this user or API.\nOauthScopes: READ_CONVERSATIONS, READ_USER',
    successDescription: 'The list of registered webHooks',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooks = os
  .route({
    method: 'POST',
    path: '/webhooks',
    tags: ['Outgoing Webhooks'],
    summary: 'Registers a WebHook',
    description:
      'Registers the webHook with the given filter and callback URL.\nOauthScopes: READ_CONVERSATIONS, READ_USER',
    successStatus: 201,
    successDescription: 'The webHook was successfully registered',
  })
  .output(WebHookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooks = os
  .route({
    method: 'DELETE',
    path: '/webhooks',
    tags: ['Outgoing Webhooks'],
    summary: 'Removes all webHooks',
    description:
      'Unregisters all webHooks of the authenticated user\nOauthScopes: READ_CONVERSATIONS, READ_USER',
    successStatus: 204,
    successDescription: 'The operation was successful',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksIncomingCreateConversationId = os
  .route({
    method: 'POST',
    path: '/webhooks/incoming/create/{conversationId}',
    tags: ['Incoming Webhooks'],
    summary: 'Create a new webhook for existing conversation.',
    description:
      'Create a new webhook. Conversation must exist and creater has to be participant.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
    successDescription: 'The created webhook object as JSON string.',
  })
  .input(
    type({
      conversationId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      'userId?': type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .output(IncomingWebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksIncomingUserUserId = os
  .route({
    method: 'GET',
    path: '/webhooks/incoming/user/{userId}',
    tags: ['Incoming Webhooks'],
    summary: 'Get all webhooks of a special user.',
    description:
      'Get all webhooks of a special user.\nOauthScopes: READ_CONVERSATIONS, MANAGE_CONVERSATIONS',
    successDescription: 'Result successful',
  })
  .input(
    type({
      userId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      'pagesize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 100'),
      'searchpointer?': type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .output(type(IncomingWebhookSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksIncomingWebhookId = os
  .route({
    method: 'POST',
    path: '/webhooks/incoming/{webhookId}',
    tags: ['Incoming Webhooks'],
    summary: 'Post text item for conversation via webhook.',
    description: 'Post text items to conversations via slack apps.',
    successDescription: 'Message was posted to conversation',
  })
  .input(
    type({
      webhookId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksIncomingWebhookId = os
  .route({
    method: 'DELETE',
    path: '/webhooks/incoming/{webhookId}',
    tags: ['Incoming Webhooks'],
    summary: 'Delete an existing webhook',
    description:
      'Delete a new webhook. Webhook must exist\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
    successDescription: 'The webhook was deleted',
  })
  .input(
    type({
      webhookId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksPresence = os
  .route({
    method: 'POST',
    path: '/webhooks/presence',
    tags: ['Outgoing Webhooks'],
    summary: 'Registers Presence WebHook registration',
    description:
      'Registers a webHook that has a presence filter with the given URL and userIds. There is a maximum number of userIds allowed\nOauthScopes: READ_USER',
    successStatus: 201,
    successDescription: 'The webHook was successfully registered',
  })
  .output(WebHookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWebhooksPresenceId = os
  .route({
    method: 'PUT',
    path: '/webhooks/presence/{id}',
    tags: ['Outgoing Webhooks'],
    summary: 'Updates a Presence WebHook registration',
    description:
      'Updates a registration of a webHook that has a presence filter. The update can be performed either on the URL and/or the userIds. The new userIds, if any, will override any existing userIds.\nOauthScopes: READ_USER',
    successDescription: 'The webHook registration was successfully updated',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .output(WebHookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksId = os
  .route({
    method: 'GET',
    path: '/webhooks/{id}',
    tags: ['Outgoing Webhooks'],
    summary: 'Gets a webHook',
    description:
      'Gets the registered webHook with the given ID.\nOauthScopes: READ_CONVERSATIONS, READ_USER',
    successDescription: 'The registered webHook with the given ID',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .output(WebHookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWebhooksId = os
  .route({
    method: 'PUT',
    path: '/webhooks/{id}',
    tags: ['Outgoing Webhooks'],
    summary: 'Updates a WebHook registration',
    description:
      'Updates a webHook registration with the given filter and callback URL.\nOauthScopes: READ_CONVERSATIONS, READ_USER',
    successDescription: 'The webHook registration was successfully updated',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .output(WebHookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksId = os
  .route({
    method: 'DELETE',
    path: '/webhooks/{id}',
    tags: ['Outgoing Webhooks'],
    summary: 'Removes a registered webHook',
    description:
      'Unregisters the webHook with the given ID.\nOauthScopes: READ_CONVERSATIONS, READ_USER',
    successStatus: 204,
    successDescription: 'The operation was successful',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
