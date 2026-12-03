import { os } from '@orpc/server'
import { type } from 'arktype'
import { OCSMetaSchema, WebhookInfoSchema } from '../components'

export const getOcsV2PhpAppsWebhookListenersApiV1Webhooks = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks',
    tags: ['webhooks'],
    summary: 'List registered webhooks',
    description: 'This endpoint requires admin access',
    successDescription: 'Webhook registrations returned',
  })
  .input(type({ 'uri?': type('string | null') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(WebhookInfoSchema).array() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsWebhookListenersApiV1Webhooks = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks',
    tags: ['webhooks'],
    summary: 'Register a new webhook',
    description: 'This endpoint requires admin access',
    successDescription: 'Webhook registration returned',
  })
  .input(
    type({
      httpMethod: type('string').describe('HTTP method to use to contact the webhook'),
      uri: type('string').describe('Webhook URI endpoint'),
      event: type('string').describe('Event class name to listen to'),
      'eventFilter?': type(type({ '[string]': type({}) }))
        .or('null')
        .describe('Mongo filter to apply to the serialized data to decide if firing'),
      'userIdFilter?': type('string | null').describe(
        'User id to filter on. The webhook will only be called by requests from this user. Empty or null means no filtering.',
      ),
      'headers?': type(type({ '[string]': 'string' }))
        .or('null')
        .describe('Array of headers to send'),
      'authMethod?': type("'none' | 'header' | null").describe('Authentication method to use'),
      'authData?': type(type({ '[string]': type({}) }))
        .or('null')
        .describe('Array of data for authentication'),
      'tokenNeeded?': type(type({ 'user_ids?': 'string[]', 'user_roles?': 'string[]' }))
        .or('null')
        .describe(
          'List of user ids for which to include auth tokens in the event. Has two fields: "user_ids" list of user uids for which tokens are needed, "user_roles" list of roles (users not defined by their ID but by the role they have in the webhook event) for which tokens can be included. Possible roles: "owner" for the user creating the webhook, "trigger" for the user triggering the webhook call. Requested auth tokens are valid for 1 hour after receiving them in the event call request.',
        ),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsWebhookListenersApiV1WebhooksId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/{id}',
    tags: ['webhooks'],
    summary: 'Get details on a registered webhook',
    description: 'This endpoint requires admin access',
    successDescription: 'Webhook registration returned',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsWebhookListenersApiV1WebhooksId = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/{id}',
    tags: ['webhooks'],
    summary: 'Update an existing webhook registration',
    description: 'This endpoint requires admin access',
    successDescription: 'Webhook registration returned',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      httpMethod: type('string').describe('HTTP method to use to contact the webhook'),
      uri: type('string').describe('Webhook URI endpoint'),
      event: type('string').describe('Event class name to listen to'),
      'eventFilter?': type(type({ '[string]': type({}) }))
        .or('null')
        .describe('Mongo filter to apply to the serialized data to decide if firing'),
      'userIdFilter?': type('string | null').describe(
        'User id to filter on. The webhook will only be called by requests from this user. Empty or null means no filtering.',
      ),
      'headers?': type(type({ '[string]': 'string' }))
        .or('null')
        .describe('Array of headers to send'),
      'authMethod?': type("'none' | 'header' | null").describe('Authentication method to use'),
      'authData?': type(type({ '[string]': type({}) }))
        .or('null')
        .describe('Array of data for authentication'),
      'tokenNeeded?': type(type({ 'user_ids?': 'string[]', 'user_roles?': 'string[]' }))
        .or('null')
        .describe(
          'List of user ids for which to include auth tokens in the event. Has two fields: "user_ids" list of user uids for which tokens are needed, "user_roles" list of roles (users not defined by their ID but by the role they have in the webhook event) for which tokens can be included. Possible roles: "owner" for the user creating the webhook, "trigger" for the user triggering the webhook call. Requested auth tokens are valid for 1 hour after receiving them in the event call request.',
        ),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsWebhookListenersApiV1WebhooksId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/{id}',
    tags: ['webhooks'],
    summary: 'Remove an existing webhook registration',
    description: 'This endpoint requires admin access',
    successDescription: 'Boolean returned whether something was deleted',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'boolean' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsWebhookListenersApiV1WebhooksByappidAppid = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/byappid/{appid}',
    tags: ['webhooks'],
    summary: 'Remove all existing webhook registration mapped to an AppAPI app id',
    description: 'This endpoint requires admin access',
    successDescription: 'Integer number of registrations deleted',
  })
  .input(type({ appid: type('string') }))
  .output(
    type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
