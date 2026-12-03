import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CancelBroadcastResponseSuccessSchema,
  CreateBroadcastOptionsSchema,
  CreateBroadcastResponseSuccessSchema,
  DuplicateBroadcastResponseSuccessSchema,
  GetBroadcastResponseSuccessSchema,
  ListBroadcastClickedLinksResponseSuccessSchema,
  ListBroadcastRecipientsResponseSuccessSchema,
  ListBroadcastsResponseSuccessSchema,
  RemoveBroadcastResponseSuccessSchema,
  SendBroadcastResponseSuccessSchema,
  UpdateBroadcastResponseSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const broadcastsRouter = t.router({
  getBroadcasts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBroadcastsResponseSuccessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBroadcasts: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBroadcastOptionsSchema))
    .output(Schema.toStandardSchemaV1(CreateBroadcastResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBroadcastsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetBroadcastResponseSuccessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBroadcastsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RemoveBroadcastResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBroadcastsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the broadcast.' }),
          ),
          audience_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Use `segment_id` instead. Unique identifier of the audience this broadcast will be sent to.',
              jsonSchemaDeprecated: true,
            }),
          ),
          segment_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique identifier of the segment this broadcast will be sent to.',
            }),
          ),
          from: Schema.optionalKey(
            Schema.String.annotate({ description: 'The email address of the sender.' }),
          ),
          subject: Schema.optionalKey(
            Schema.String.annotate({ description: 'The subject line of the email.' }),
          ),
          reply_to: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The email addresses to which replies should be sent.',
            }),
          ),
          preview_text: Schema.optionalKey(
            Schema.String.annotate({ description: 'The preview text of the email.' }),
          ),
          html: Schema.optionalKey(
            Schema.String.annotate({ description: 'The HTML version of the message.' }),
          ),
          text: Schema.optionalKey(
            Schema.String.annotate({ description: 'The plain text version of the message.' }),
          ),
          topic_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The topic ID that the broadcast will be scoped to.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateBroadcastResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBroadcastsIdSend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          scheduled_at: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Schedule email to be sent later. The date should be in ISO 8601 format.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SendBroadcastResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBroadcastsIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(CancelBroadcastResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBroadcastsIdDuplicate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(DuplicateBroadcastResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBroadcastsIdRecipients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          type: Schema.Literals([
            'sent',
            'delivered',
            'opened',
            'clicked',
            'bounced',
            'complained',
            'unsubscribed',
            'suppressed',
          ]),
          email: Schema.optionalKey(Schema.String),
          bounce_type: Schema.optionalKey(
            Schema.Literals(['permanent', 'transient', 'undetermined']),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBroadcastRecipientsResponseSuccessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBroadcastsIdClickedLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBroadcastClickedLinksResponseSuccessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
