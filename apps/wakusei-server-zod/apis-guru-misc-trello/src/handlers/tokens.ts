import { os } from '@orpc/server'
import * as z from 'zod'

export const getTokensToken = os
  .route({
    method: 'GET',
    path: '/tokens/{token}',
    tags: ['token'],
    summary: 'getTokensByToken()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      token: z.string(),
      fields: z.string().default('all').exactOptional(),
      webhooks: z.string().exactOptional(),
      key: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTokensToken = os
  .route({
    method: 'DELETE',
    path: '/tokens/{token}',
    tags: ['token'],
    summary: 'deleteTokensByToken()',
    successDescription: 'Success',
  })
  .input(z.object({ token: z.string(), key: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTokensTokenMember = os
  .route({
    method: 'GET',
    path: '/tokens/{token}/member',
    tags: ['token'],
    summary: 'getTokensMemberByToken()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      token: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTokensTokenMemberField = os
  .route({
    method: 'GET',
    path: '/tokens/{token}/member/{field}',
    tags: ['token'],
    summary: 'getTokensMemberByTokenByField()',
    successDescription: 'Success',
  })
  .input(z.object({ token: z.string(), field: z.string(), key: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTokensTokenWebhooks = os
  .route({
    method: 'GET',
    path: '/tokens/{token}/webhooks',
    tags: ['token'],
    summary: 'getTokensWebhooksByToken()',
    successDescription: 'Success',
  })
  .input(z.object({ token: z.string(), key: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTokensTokenWebhooks = os
  .route({
    method: 'POST',
    path: '/tokens/{token}/webhooks',
    tags: ['token'],
    summary: 'addTokensWebhooksByToken()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      token: z.string(),
      key: z.string(),
      callbackURL: z
        .string()
        .meta({ description: 'A valid URL that is reachable with a HEAD request' })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
      idModel: z.string().meta({ description: 'id of the model to be monitored' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTokensTokenWebhooks = os
  .route({
    method: 'PUT',
    path: '/tokens/{token}/webhooks',
    tags: ['token'],
    summary: 'updateTokensWebhooksByToken()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      token: z.string(),
      key: z.string(),
      callbackURL: z
        .string()
        .meta({ description: 'A valid URL that is reachable with a HEAD request' })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
      idModel: z.string().meta({ description: 'id of the model to be monitored' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTokensTokenWebhooksIdWebhook = os
  .route({
    method: 'GET',
    path: '/tokens/{token}/webhooks/{idWebhook}',
    tags: ['token'],
    summary: 'getTokensWebhooksByTokenByIdWebhook()',
    successDescription: 'Success',
  })
  .input(z.object({ token: z.string(), idWebhook: z.string(), key: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTokensTokenWebhooksIdWebhook = os
  .route({
    method: 'DELETE',
    path: '/tokens/{token}/webhooks/{idWebhook}',
    tags: ['token'],
    summary: 'deleteTokensWebhooksByTokenByIdWebhook()',
    successDescription: 'Success',
  })
  .input(z.object({ token: z.string(), idWebhook: z.string(), key: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTokensTokenField = os
  .route({
    method: 'GET',
    path: '/tokens/{token}/{field}',
    tags: ['token'],
    summary: 'getTokensByTokenByField()',
    successDescription: 'Success',
  })
  .input(z.object({ token: z.string(), field: z.string(), key: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
