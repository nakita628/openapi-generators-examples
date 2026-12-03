import { os } from '@orpc/server'
import * as v from 'valibot'
import { AuthProviderSchema, WebhookLogSchema, WebhookSchema } from '../components'

export const getWebhooks = os
  .route({
    method: 'GET',
    path: '/webhooks',
    tags: ['Administration'],
    summary: 'Get webhooks',
    successDescription: 'webhooks',
  })
  .input(v.object({ expand: v.optional(v.string()) }))
  .output(
    v.object({
      total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      webhooks: v.array(WebhookSchema),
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
  .input(v.object({ expand: v.optional(v.string()) }))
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
  .input(v.object({ expand: v.optional(v.string()) }))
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
  .input(v.object({ expand: v.optional(v.string()) }))
  .output(
    v.object({
      authproviders: v.array(AuthProviderSchema),
      total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
  .input(v.object({ expand: v.optional(v.string()) }))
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
  .input(v.object({ expand: v.optional(v.string()) }))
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
    v.object({
      id_auth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expand: v.optional(v.string()),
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
    v.object({
      id_auth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expand: v.optional(v.string()),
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
    v.object({
      id_auth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expand: v.optional(v.string()),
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
    v.object({
      id_webhook: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expand: v.optional(v.string()),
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
    v.object({
      id_webhook: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expand: v.optional(v.string()),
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
    v.object({
      id_webhook: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expand: v.optional(v.string()),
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
    v.object({
      id_webhook: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expand: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      webhooks: v.array(WebhookSchema),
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
    v.object({
      id_webhook: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expand: v.optional(v.string()),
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
    v.object({
      id_webhook: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expand: v.optional(v.string()),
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
    v.object({
      id_webhook: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      key: v.string(),
      expand: v.optional(v.string()),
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
    v.object({
      id_webhook: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      key: v.string(),
      expand: v.optional(v.string()),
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
    v.object({
      id_webhook: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      key: v.string(),
      expand: v.optional(v.string()),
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
    v.object({
      id_webhook: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      id_user: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      min_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      max_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      expand: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      webhooklogs: v.array(WebhookLogSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
