import { os } from '@orpc/server'
import { type } from 'arktype'
import { WebhookSchema, WebhooksSchema } from '../components'

export const getWebhooks = os
  .route({
    method: 'GET',
    path: '/webhooks',
    tags: ['Webhooks'],
    summary: 'List all webhooks',
    description:
      'Returns all defined webhooks for the requesting application.\n\nThis API only returns webhooks that are applied to files or folders that are\nowned by the authenticated user. This means that an admin can not see webhooks\ncreated by a service account unless the admin has access to those folders, and\nvice versa.',
    successDescription: 'Returns a list of webhooks.',
  })
  .input(
    type({
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    }),
  )
  .output(WebhooksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooks = os
  .route({
    method: 'POST',
    path: '/webhooks',
    tags: ['Webhooks'],
    summary: 'Create webhook',
    description: 'Creates a webhook.',
    successStatus: 201,
    successDescription: 'Returns the new webhook object.',
  })
  .input(
    type({
      target: type({
        'id?': type('string').describe('The ID of the item to trigger a webhook.'),
        'type?': type("'file' | 'folder'").describe('The type of item to trigger a webhook.'),
      }).describe('The item that will trigger the webhook.'),
      address: type('string').describe('The URL that is notified by this webhook.'),
      triggers: type(
        type
          .enumerated(
            'FILE.UPLOADED',
            'FILE.PREVIEWED',
            'FILE.DOWNLOADED',
            'FILE.TRASHED',
            'FILE.DELETED',
            'FILE.RESTORED',
            'FILE.COPIED',
            'FILE.MOVED',
            'FILE.LOCKED',
            'FILE.UNLOCKED',
            'FILE.RENAMED',
            'COMMENT.CREATED',
            'COMMENT.UPDATED',
            'COMMENT.DELETED',
            'TASK_ASSIGNMENT.CREATED',
            'TASK_ASSIGNMENT.UPDATED',
            'METADATA_INSTANCE.CREATED',
            'METADATA_INSTANCE.UPDATED',
            'METADATA_INSTANCE.DELETED',
            'FOLDER.CREATED',
            'FOLDER.RENAMED',
            'FOLDER.DOWNLOADED',
            'FOLDER.RESTORED',
            'FOLDER.DELETED',
            'FOLDER.COPIED',
            'FOLDER.MOVED',
            'FOLDER.TRASHED',
            'WEBHOOK.DELETED',
            'COLLABORATION.CREATED',
            'COLLABORATION.ACCEPTED',
            'COLLABORATION.REJECTED',
            'COLLABORATION.REMOVED',
            'COLLABORATION.UPDATED',
            'SHARED_LINK.DELETED',
            'SHARED_LINK.CREATED',
            'SHARED_LINK.UPDATED',
            'SIGN_REQUEST.COMPLETED',
            'SIGN_REQUEST.DECLINED',
            'SIGN_REQUEST.EXPIRED',
            'SIGN_REQUEST.SIGNER_EMAIL_BOUNCED',
            'SIGN_REQUEST.SIGN_SIGNER_SIGNED',
            'SIGN_REQUEST.SIGN_DOCUMENT_CREATED',
            'SIGN_REQUEST.SIGN_ERROR_FINALIZING',
          )
          .describe('The event name that triggered this webhook.'),
      )
        .array()
        .describe('An array of event names that this webhook is\nto be triggered for.'),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksWebhookId = os
  .route({
    method: 'GET',
    path: '/webhooks/{webhook_id}',
    tags: ['Webhooks'],
    summary: 'Get webhook',
    description: 'Retrieves a specific webhook.',
    successDescription: 'Returns a webhook object.',
  })
  .input(type({ webhook_id: type('string') }))
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWebhooksWebhookId = os
  .route({
    method: 'PUT',
    path: '/webhooks/{webhook_id}',
    tags: ['Webhooks'],
    summary: 'Update webhook',
    description: 'Updates a webhook.',
    successDescription: 'Returns the new webhook object.',
  })
  .input(
    type({
      webhook_id: type('string'),
      'target?': type({
        'id?': type('string').describe('The ID of the item to trigger a webhook.'),
        'type?': type("'file' | 'folder'").describe('The type of item to trigger a webhook.'),
      }).describe('The item that will trigger the webhook.'),
      'address?': type('string').describe('The URL that is notified by this webhook.'),
      'triggers?': type(
        type
          .enumerated(
            'FILE.UPLOADED',
            'FILE.PREVIEWED',
            'FILE.DOWNLOADED',
            'FILE.TRASHED',
            'FILE.DELETED',
            'FILE.RESTORED',
            'FILE.COPIED',
            'FILE.MOVED',
            'FILE.LOCKED',
            'FILE.UNLOCKED',
            'FILE.RENAMED',
            'COMMENT.CREATED',
            'COMMENT.UPDATED',
            'COMMENT.DELETED',
            'TASK_ASSIGNMENT.CREATED',
            'TASK_ASSIGNMENT.UPDATED',
            'METADATA_INSTANCE.CREATED',
            'METADATA_INSTANCE.UPDATED',
            'METADATA_INSTANCE.DELETED',
            'FOLDER.CREATED',
            'FOLDER.RENAMED',
            'FOLDER.DOWNLOADED',
            'FOLDER.RESTORED',
            'FOLDER.DELETED',
            'FOLDER.COPIED',
            'FOLDER.MOVED',
            'FOLDER.TRASHED',
            'WEBHOOK.DELETED',
            'COLLABORATION.CREATED',
            'COLLABORATION.ACCEPTED',
            'COLLABORATION.REJECTED',
            'COLLABORATION.REMOVED',
            'COLLABORATION.UPDATED',
            'SHARED_LINK.DELETED',
            'SHARED_LINK.CREATED',
            'SHARED_LINK.UPDATED',
            'SIGN_REQUEST.COMPLETED',
            'SIGN_REQUEST.DECLINED',
            'SIGN_REQUEST.EXPIRED',
            'SIGN_REQUEST.SIGNER_EMAIL_BOUNCED',
            'SIGN_REQUEST.SIGN_SIGNER_SIGNED',
            'SIGN_REQUEST.SIGN_DOCUMENT_CREATED',
            'SIGN_REQUEST.SIGN_ERROR_FINALIZING',
          )
          .describe('The event name that triggered this webhook.'),
      )
        .array()
        .describe('An array of event names that this webhook is\nto be triggered for.'),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksWebhookId = os
  .route({
    method: 'DELETE',
    path: '/webhooks/{webhook_id}',
    tags: ['Webhooks'],
    summary: 'Remove webhook',
    description: 'Deletes a webhook.',
    successStatus: 204,
    successDescription:
      'An empty response will be returned when the webhook\nwas successfully deleted.',
  })
  .input(type({ webhook_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
