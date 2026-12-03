import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WebhookSchema, WebhooksSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .input(
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
    )
    .output(WebhooksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookId: t.procedure
    .input(v.object({ webhook_id: v.string() }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksWebhookId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookId: t.procedure.input(v.object({ webhook_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
