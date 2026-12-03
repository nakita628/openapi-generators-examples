import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import { WebhookSchema, WebhooksSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhooksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The ID of the item to trigger a webhook.',
                jsonSchemaExamples: ['1231232'],
              }),
            ),
            type: Schema.optionalKey(
              Schema.Literals(['file', 'folder']).annotate({
                description: 'The type of item to trigger a webhook.',
                jsonSchemaExamples: ['file'],
              }),
            ),
          }).annotate({ description: 'The item that will trigger the webhook.' }),
          address: Schema.String.annotate({
            description: 'The URL that is notified by this webhook.',
            jsonSchemaExamples: ['https://example.com/webhooks'],
          }),
          triggers: Schema.Array(
            Schema.Literals([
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
            ]).annotate({
              description: 'The event name that triggered this webhook.',
              jsonSchemaExamples: ['FILE.UPLOADED'],
            }),
          ).annotate({
            description: 'An array of event names that this webhook is\nto be triggered for.',
            jsonSchemaExamples: [['FILE.UPLOADED']],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook_id: Schema.String,
          target: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The ID of the item to trigger a webhook.',
                  jsonSchemaExamples: ['1231232'],
                }),
              ),
              type: Schema.optionalKey(
                Schema.Literals(['file', 'folder']).annotate({
                  description: 'The type of item to trigger a webhook.',
                  jsonSchemaExamples: ['file'],
                }),
              ),
            }).annotate({ description: 'The item that will trigger the webhook.' }),
          ),
          address: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL that is notified by this webhook.',
              jsonSchemaExamples: ['https://example.com/webhooks'],
            }),
          ),
          triggers: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              ]).annotate({
                description: 'The event name that triggered this webhook.',
                jsonSchemaExamples: ['FILE.UPLOADED'],
              }),
            ).annotate({
              description: 'An array of event names that this webhook is\nto be triggered for.',
              jsonSchemaExamples: [['FILE.UPLOADED']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
