import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const conversationsCloseRouter = t.router({
  postConversationsClose: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            already_closed: Schema.optionalKey(Schema.Boolean),
            no_op: Schema.optionalKey(Schema.Boolean),
            ok: DefsOkTrueSchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['already_closed', 'no_op', 'ok'].includes(key)),
            ),
          )
          .annotate({ description: 'Schema for successful response conversations.close method' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
