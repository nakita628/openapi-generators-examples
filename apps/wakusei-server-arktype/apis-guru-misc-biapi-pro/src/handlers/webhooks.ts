import { os } from '@orpc/server'
import { type } from 'arktype'
import { AuthProviderSchema, WebhookLogSchema, WebhookSchema } from '../components'

export const getWebhooks = os
  .route({
    method: 'GET',
    path: '/webhooks',
    tags: ['Administration'],
    summary: 'Get webhooks',
    successDescription: 'webhooks',
  })
  .input(type({ 'expand?': type('string') }))
  .output(
    type({
      'total?': type('number').describe('total number of results'),
      webhooks: type(WebhookSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooks = os
  .route({
    method: 'POST',
    path: '/webhooks',
    tags: ['Administration'],
    summary: 'Adds a new webhook',
    successDescription: 'Successful POST on Webhook resource',
  })
  .input(type({ 'expand?': type('string') }))
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooks = os
  .route({
    method: 'DELETE',
    path: '/webhooks',
    tags: ['Administration'],
    summary: 'Deletes all webhooks',
    description: 'Updates the deleted field with the date of the deletion<br><br>',
    successDescription: 'Successful DELETE on Webhook resource',
  })
  .input(type({ 'expand?': type('string') }))
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksAuth = os
  .route({
    method: 'GET',
    path: '/webhooks/auth',
    tags: ['Administration'],
    summary: 'Get webhooks authentication types',
    successDescription: 'authproviders',
  })
  .input(type({ 'expand?': type('string') }))
  .output(
    type({
      authproviders: type(AuthProviderSchema).array(),
      'total?': type('number').describe('total number of results'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksAuth = os
  .route({
    method: 'POST',
    path: '/webhooks/auth',
    tags: ['Administration'],
    summary: 'Adds a new webhook authentication type',
    successDescription: 'Successful POST on AuthProvider resource',
  })
  .input(type({ 'expand?': type('string') }))
  .output(AuthProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksAuth = os
  .route({
    method: 'DELETE',
    path: '/webhooks/auth',
    tags: ['Administration'],
    summary: 'Deletes all webhook authentication types',
    successDescription: 'Successful DELETE on AuthProvider resource',
  })
  .input(type({ 'expand?': type('string') }))
  .output(AuthProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksAuthIdAuth = os
  .route({
    method: 'POST',
    path: '/webhooks/auth/{id_auth}',
    tags: ['Administration'],
    summary: 'Updates the webhook authentication type',
    successDescription: 'Successful POST on AuthProvider resource',
  })
  .input(
    type({
      id_auth: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
    }),
  )
  .output(AuthProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWebhooksAuthIdAuth = os
  .route({
    method: 'PUT',
    path: '/webhooks/auth/{id_auth}',
    tags: ['Administration'],
    summary: 'Updates the webhook authentication type',
    successDescription: 'Successful PUT on AuthProvider resource',
  })
  .input(
    type({
      id_auth: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
    }),
  )
  .output(AuthProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksAuthIdAuth = os
  .route({
    method: 'DELETE',
    path: '/webhooks/auth/{id_auth}',
    tags: ['Administration'],
    summary: 'Deletes the webhook authentication type',
    description: 'Updates the deleted field with the date of the deletion<br><br>',
    successDescription: 'Successful DELETE on AuthProvider resource',
  })
  .input(
    type({
      id_auth: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
    }),
  )
  .output(AuthProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksIdWebhook = os
  .route({
    method: 'POST',
    path: '/webhooks/{id_webhook}',
    tags: ['Administration'],
    summary: 'Updates a webhook',
    successDescription: 'Successful POST on Webhook resource',
  })
  .input(
    type({
      id_webhook: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWebhooksIdWebhook = os
  .route({
    method: 'PUT',
    path: '/webhooks/{id_webhook}',
    tags: ['Administration'],
    summary: 'Updates a webhook',
    successDescription: 'Successful PUT on Webhook resource',
  })
  .input(
    type({
      id_webhook: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksIdWebhook = os
  .route({
    method: 'DELETE',
    path: '/webhooks/{id_webhook}',
    tags: ['Administration'],
    summary: 'Deletes a webhook',
    description: 'Updates the deleted field with the date of the deletion<br><br>',
    successDescription: 'Successful DELETE on Webhook resource',
  })
  .input(
    type({
      id_webhook: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksIdWebhookAddToData = os
  .route({
    method: 'GET',
    path: '/webhooks/{id_webhook}/add_to_data',
    tags: ['Administration'],
    summary: 'retrieve the list of the value to add in webhooks when sending the requested webhook',
    successDescription: 'webhooks',
  })
  .input(
    type({
      id_webhook: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
    }),
  )
  .output(
    type({
      'total?': type('number').describe('total number of results'),
      webhooks: type(WebhookSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksIdWebhookAddToData = os
  .route({
    method: 'POST',
    path: '/webhooks/{id_webhook}/add_to_data',
    tags: ['Administration'],
    summary: 'Setup a field to store in user config when calling the endpoint',
    description:
      'For each parameter, a value will be added in the webhook data. Use the key to set the name of the field. The values that can be added are to be found in the user configuration.<br><br>',
    successDescription: 'Successful POST on Webhook resource',
  })
  .input(
    type({
      id_webhook: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksIdWebhookAddToData = os
  .route({
    method: 'DELETE',
    path: '/webhooks/{id_webhook}/add_to_data',
    tags: ['Administration'],
    summary: 'delete all entries',
    successDescription: 'Successful DELETE on Webhook resource',
  })
  .input(
    type({
      id_webhook: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksIdWebhookAddToDataKey = os
  .route({
    method: 'GET',
    path: '/webhooks/{id_webhook}/add_to_data/{key}',
    tags: ['Administration'],
    summary: 'retrieve the value to add in the requested webhook for the requested name',
    successDescription: 'Successful GET on Webhook resource',
  })
  .input(
    type({
      id_webhook: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      key: type('string'),
      'expand?': type('string'),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksIdWebhookAddToDataKey = os
  .route({
    method: 'POST',
    path: '/webhooks/{id_webhook}/add_to_data/{key}',
    tags: ['Administration'],
    summary: 'upate the requested field to store in user config when calling the endpoint',
    description:
      'For each parameter, a value will be added in the webhook data. Use the key to set the name of the field. The values that can be added are to be found in the user configuration.<br><br>',
    successDescription: 'Successful POST on Webhook resource',
  })
  .input(
    type({
      id_webhook: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      key: type('string'),
      'expand?': type('string'),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksIdWebhookAddToDataKey = os
  .route({
    method: 'DELETE',
    path: '/webhooks/{id_webhook}/add_to_data/{key}',
    tags: ['Administration'],
    summary: 'delete the requested entry',
    successDescription: 'Successful DELETE on Webhook resource',
  })
  .input(
    type({
      id_webhook: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      key: type('string'),
      'expand?': type('string'),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksIdWebhookLogs = os
  .route({
    method: 'GET',
    path: '/webhooks/{id_webhook}/logs',
    tags: ['Administration'],
    summary: 'Get webhooks logs.',
    description:
      'Get logs of the webhooks.<br><br>By default, it selects logs for the last month. You can use "min_date" and "max_date" to change boundary dates.<br><br>',
    successDescription: 'webhooklogs',
  })
  .input(
    type({
      id_webhook: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'id_user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'min_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'max_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'expand?': type('string'),
    }),
  )
  .output(
    type({
      'total?': type('number').describe('total number of results'),
      webhooklogs: type(WebhookLogSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
