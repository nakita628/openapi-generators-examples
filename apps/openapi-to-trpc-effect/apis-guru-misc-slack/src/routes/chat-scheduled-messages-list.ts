import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsChannelIdSchema, DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const chatScheduledMessagesListRouter = t.router({
  getChatScheduledMessagesList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: Schema.optionalKey(Schema.String),
          latest: Schema.optionalKey(Schema.Number),
          oldest: Schema.optionalKey(Schema.Number),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            ok: DefsOkTrueSchema,
            response_metadata: Schema.StructWithRest(
              Schema.Struct({ next_cursor: Schema.String }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['next_cursor'].includes(key)),
              ),
            ),
            scheduled_messages: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  channel_id: DefsChannelIdSchema,
                  date_created: Schema.Number.check(Schema.isInt()),
                  id: Schema.String.check(Schema.isPattern(/^[Q][A-Z0-9]{8,}$/)),
                  post_at: Schema.Number.check(Schema.isInt()),
                  text: Schema.optionalKey(Schema.String),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['channel_id', 'date_created', 'id', 'post_at', 'text'].includes(key),
                  ),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['ok', 'response_metadata', 'scheduled_messages'].includes(key),
              ),
            ),
          )
          .annotate({
            description: 'Schema for successful response from chat.scheduledMessages.list method',
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
