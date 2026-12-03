import { os } from '@orpc/server'
import * as v from 'valibot'

export const postWebhooks = os
  .route({
    method: 'POST',
    path: '/webhooks',
    tags: ['webhook'],
    summary: 'addWebhooks()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      key: v.string(),
      token: v.string(),
      active: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      callbackURL: v.optional(
        v.pipe(v.string(), v.description('A valid URL that is reachable with a HEAD request')),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
      idModel: v.optional(
        v.pipe(v.string(), v.description('id of the model that should be hooked')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWebhooks = os
  .route({
    method: 'PUT',
    path: '/webhooks/',
    tags: ['webhook'],
    summary: 'updateWebhooks()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      key: v.string(),
      token: v.string(),
      active: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      callbackURL: v.optional(
        v.pipe(v.string(), v.description('A valid URL that is reachable with a HEAD request')),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
      idModel: v.optional(
        v.pipe(v.string(), v.description('id of the model that should be hooked')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksIdWebhook = os
  .route({
    method: 'GET',
    path: '/webhooks/{idWebhook}',
    tags: ['webhook'],
    summary: 'getWebhooksByIdWebhook()',
    successDescription: 'Success',
  })
  .input(v.object({ idWebhook: v.string(), key: v.string(), token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWebhooksIdWebhook = os
  .route({
    method: 'PUT',
    path: '/webhooks/{idWebhook}',
    tags: ['webhook'],
    summary: 'updateWebhooksByIdWebhook()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idWebhook: v.string(),
      key: v.string(),
      token: v.string(),
      active: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      callbackURL: v.optional(
        v.pipe(v.string(), v.description('A valid URL that is reachable with a HEAD request')),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
      idModel: v.optional(
        v.pipe(v.string(), v.description('id of the model that should be hooked')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksIdWebhook = os
  .route({
    method: 'DELETE',
    path: '/webhooks/{idWebhook}',
    tags: ['webhook'],
    summary: 'deleteWebhooksByIdWebhook()',
    successDescription: 'Success',
  })
  .input(v.object({ idWebhook: v.string(), key: v.string(), token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWebhooksIdWebhookActive = os
  .route({
    method: 'PUT',
    path: '/webhooks/{idWebhook}/active',
    tags: ['webhook'],
    summary: 'updateWebhooksActiveByIdWebhook()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idWebhook: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWebhooksIdWebhookCallbackURL = os
  .route({
    method: 'PUT',
    path: '/webhooks/{idWebhook}/callbackURL',
    tags: ['webhook'],
    summary: 'updateWebhooksCallbackURLByIdWebhook()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idWebhook: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('A valid URL that is reachable with a HEAD request')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWebhooksIdWebhookDescription = os
  .route({
    method: 'PUT',
    path: '/webhooks/{idWebhook}/description',
    tags: ['webhook'],
    summary: 'updateWebhooksDescriptionByIdWebhook()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idWebhook: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWebhooksIdWebhookIdModel = os
  .route({
    method: 'PUT',
    path: '/webhooks/{idWebhook}/idModel',
    tags: ['webhook'],
    summary: 'updateWebhooksIdModelByIdWebhook()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idWebhook: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description('id of the model to be monitored'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksIdWebhookField = os
  .route({
    method: 'GET',
    path: '/webhooks/{idWebhook}/{field}',
    tags: ['webhook'],
    summary: 'getWebhooksByIdWebhookByField()',
    successDescription: 'Success',
  })
  .input(v.object({ idWebhook: v.string(), field: v.string(), key: v.string(), token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
