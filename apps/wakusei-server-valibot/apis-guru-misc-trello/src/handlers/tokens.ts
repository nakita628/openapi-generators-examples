import { os } from '@orpc/server'
import * as v from 'valibot'

export const getTokensToken = os
  .route({
    method: 'GET',
    path: '/tokens/{token}',
    tags: ['token'],
    summary: 'getTokensByToken()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      token: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      webhooks: v.optional(v.string()),
      key: v.string(),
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
  .input(v.object({ token: v.string(), key: v.string() }))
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
    v.object({
      token: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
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
  .input(v.object({ token: v.string(), field: v.string(), key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTokensTokenWebhooks = os
  .route({
    method: 'GET',
    path: '/tokens/{token}/webhooks',
    tags: ['token'],
    summary: 'getTokensWebhooksByToken()',
    successDescription: 'Success',
  })
  .input(v.object({ token: v.string(), key: v.string() }))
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
    v.object({
      token: v.string(),
      key: v.string(),
      callbackURL: v.optional(
        v.pipe(v.string(), v.description('A valid URL that is reachable with a HEAD request')),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
      idModel: v.optional(v.pipe(v.string(), v.description('id of the model to be monitored'))),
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
    v.object({
      token: v.string(),
      key: v.string(),
      callbackURL: v.optional(
        v.pipe(v.string(), v.description('A valid URL that is reachable with a HEAD request')),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
      idModel: v.optional(v.pipe(v.string(), v.description('id of the model to be monitored'))),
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
  .input(v.object({ token: v.string(), idWebhook: v.string(), key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTokensTokenWebhooksIdWebhook = os
  .route({
    method: 'DELETE',
    path: '/tokens/{token}/webhooks/{idWebhook}',
    tags: ['token'],
    summary: 'deleteTokensWebhooksByTokenByIdWebhook()',
    successDescription: 'Success',
  })
  .input(v.object({ token: v.string(), idWebhook: v.string(), key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTokensTokenField = os
  .route({
    method: 'GET',
    path: '/tokens/{token}/{field}',
    tags: ['token'],
    summary: 'getTokensByTokenByField()',
    successDescription: 'Success',
  })
  .input(v.object({ token: v.string(), field: v.string(), key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
