import { os } from '@orpc/server'
import * as z from 'zod'

export const postWebhooks = os
  .route({
    method: 'POST',
    path: '/webhooks',
    tags: ['webhook'],
    summary: 'addWebhooks()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      key: z.string(),
      token: z.string(),
      active: z.string().meta({ description: ' true or false' }).exactOptional(),
      callbackURL: z
        .string()
        .meta({ description: 'A valid URL that is reachable with a HEAD request' })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
      idModel: z
        .string()
        .meta({ description: 'id of the model that should be hooked' })
        .exactOptional(),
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
    z.object({
      key: z.string(),
      token: z.string(),
      active: z.string().meta({ description: ' true or false' }).exactOptional(),
      callbackURL: z
        .string()
        .meta({ description: 'A valid URL that is reachable with a HEAD request' })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
      idModel: z
        .string()
        .meta({ description: 'id of the model that should be hooked' })
        .exactOptional(),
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
  .input(z.object({ idWebhook: z.string(), key: z.string(), token: z.string() }))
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
    z.object({
      idWebhook: z.string(),
      key: z.string(),
      token: z.string(),
      active: z.string().meta({ description: ' true or false' }).exactOptional(),
      callbackURL: z
        .string()
        .meta({ description: 'A valid URL that is reachable with a HEAD request' })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
      idModel: z
        .string()
        .meta({ description: 'id of the model that should be hooked' })
        .exactOptional(),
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
  .input(z.object({ idWebhook: z.string(), key: z.string(), token: z.string() }))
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
    z.object({
      idWebhook: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: ' true or false' }).exactOptional(),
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
    z.object({
      idWebhook: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'A valid URL that is reachable with a HEAD request' })
        .exactOptional(),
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
    z.object({
      idWebhook: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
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
    z.object({
      idWebhook: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: 'id of the model to be monitored' }).exactOptional(),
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
  .input(z.object({ idWebhook: z.string(), field: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
