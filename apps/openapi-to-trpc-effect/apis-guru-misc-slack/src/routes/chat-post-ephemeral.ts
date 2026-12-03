import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema, DefsTsSchema } from '../components'

const t = initTRPC.create()

export const chatPostEphemeralRouter = t.router({
  postChatPostEphemeral: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ message_ts: DefsTsSchema, ok: DefsOkTrueSchema }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ])
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['message_ts', 'ok'].includes(key)),
            ),
          )
          .annotate({
            description: 'Schema for successful response from chat.postEphemeral method',
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
