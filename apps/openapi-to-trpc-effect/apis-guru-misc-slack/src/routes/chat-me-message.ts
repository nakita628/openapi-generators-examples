import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsChannelSchema, DefsOkTrueSchema, DefsTsSchema } from '../components'

const t = initTRPC.create()

export const chatMeMessageRouter = t.router({
  postChatMeMessage: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            channel: Schema.optionalKey(DefsChannelSchema),
            ok: DefsOkTrueSchema,
            ts: Schema.optionalKey(DefsTsSchema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['channel', 'ok', 'ts'].includes(key)),
            ),
          )
          .annotate({ description: 'Schema for successful response from chat.meMessage method' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
