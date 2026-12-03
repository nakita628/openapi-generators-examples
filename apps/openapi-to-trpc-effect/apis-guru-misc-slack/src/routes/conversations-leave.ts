import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const conversationsLeaveRouter = t.router({
  postConversationsLeave: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            not_in_channel: Schema.optionalKey(Schema.Literal(true)),
            ok: DefsOkTrueSchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['not_in_channel', 'ok'].includes(key)),
            ),
          )
          .annotate({
            description: 'Schema for successful response from conversations.leave method',
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
