import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema, ObjsMessageSchema } from '../components'

const t = initTRPC.create()

export const conversationsHistoryRouter = t.router({
  getConversationsHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          channel: Schema.optionalKey(Schema.String),
          latest: Schema.optionalKey(Schema.Number),
          oldest: Schema.optionalKey(Schema.Number),
          inclusive: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            channel_actions_count: Schema.Number.check(Schema.isInt()),
            channel_actions_ts: Schema.Unknown,
            has_more: Schema.Boolean,
            messages: Schema.Array(ObjsMessageSchema).check(
              Schema.isMinLength(1),
              Schema.isUnique(),
            ),
            ok: DefsOkTrueSchema,
            pin_count: Schema.Number.check(Schema.isInt()),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'channel_actions_count',
                  'channel_actions_ts',
                  'has_more',
                  'messages',
                  'ok',
                  'pin_count',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description: 'Schema for successful response from conversations.history method',
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
