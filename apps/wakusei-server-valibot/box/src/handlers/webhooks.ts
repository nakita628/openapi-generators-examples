import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      marker: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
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
    v.object({
      target: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the item to trigger a webhook.'),
              v.metadata({ examples: ['1231232'] }),
            ),
            type: v.pipe(
              v.picklist(['file', 'folder']),
              v.description('The type of item to trigger a webhook.'),
              v.metadata({ examples: ['file'] }),
            ),
          }),
        ),
        v.description('The item that will trigger the webhook.'),
      ),
      address: v.pipe(
        v.string(),
        v.description('The URL that is notified by this webhook.'),
        v.metadata({ examples: ['https://example.com/webhooks'] }),
      ),
      triggers: v.pipe(
        v.array(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('The event name that triggered this webhook.'),
            v.metadata({ examples: ['FILE.UPLOADED'] }),
          ),
        ),
        v.description('An array of event names that this webhook is\nto be triggered for.'),
        v.metadata({ examples: [['FILE.UPLOADED']] }),
      ),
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
  .input(v.object({ webhook_id: v.string() }))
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
    v.object({
      webhook_id: v.string(),
      target: v.optional(
        v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The ID of the item to trigger a webhook.'),
                v.metadata({ examples: ['1231232'] }),
              ),
              type: v.pipe(
                v.picklist(['file', 'folder']),
                v.description('The type of item to trigger a webhook.'),
                v.metadata({ examples: ['file'] }),
              ),
            }),
          ),
          v.description('The item that will trigger the webhook.'),
        ),
      ),
      address: v.optional(
        v.pipe(
          v.string(),
          v.description('The URL that is notified by this webhook.'),
          v.metadata({ examples: ['https://example.com/webhooks'] }),
        ),
      ),
      triggers: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.picklist([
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
              ]),
              v.description('The event name that triggered this webhook.'),
              v.metadata({ examples: ['FILE.UPLOADED'] }),
            ),
          ),
          v.description('An array of event names that this webhook is\nto be triggered for.'),
          v.metadata({ examples: [['FILE.UPLOADED']] }),
        ),
      ),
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
  .input(v.object({ webhook_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
