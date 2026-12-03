import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

const t = initTRPC.create()

export const conversationsJoinRouter = t.router({
  postConversationsJoin: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            channel: ObjsConversationSchema,
            ok: DefsOkTrueSchema,
            response_metadata: Schema.optionalKey(
              Schema.Struct({
                warnings: Schema.optionalKey(
                  Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isUnique()),
                ),
              }),
            ),
            warning: Schema.optionalKey(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['channel', 'ok', 'response_metadata', 'warning'].includes(key),
              ),
            ),
          )
          .annotate({
            description: 'Schema for successful response from conversations.join method',
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
