import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsChannelSchema, DefsOkTrueSchema, DefsTsSchema } from '../components'

const t = initTRPC.create()

export const chatDeleteRouter = t.router({
  postChatDelete: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({ channel: DefsChannelSchema, ok: DefsOkTrueSchema, ts: DefsTsSchema }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['channel', 'ok', 'ts'].includes(key)),
            ),
          )
          .annotate({ description: 'Schema for successful response of chat.delete method' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
