import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const conversationsRepliesRouter = t.router({
  getConversationsReplies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          channel: Schema.optionalKey(Schema.String),
          ts: Schema.optionalKey(Schema.Number),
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
            has_more: Schema.optionalKey(Schema.Boolean),
            messages: Schema.Array(Schema.Unknown),
            ok: DefsOkTrueSchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['has_more', 'messages', 'ok'].includes(key)),
            ),
          )
          .annotate({
            description: 'Schema for successful response from conversations.replies method',
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
