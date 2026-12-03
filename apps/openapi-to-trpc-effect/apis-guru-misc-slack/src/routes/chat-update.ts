import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const chatUpdateRouter = t.router({
  postChatUpdate: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            channel: Schema.String,
            message: Schema.Struct({
              attachments: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              blocks: Schema.optionalKey(Schema.Struct({})),
              text: Schema.String,
            }),
            ok: DefsOkTrueSchema,
            text: Schema.String,
            ts: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['channel', 'message', 'ok', 'text', 'ts'].includes(key),
              ),
            ),
          )
          .annotate({ description: 'Schema for successful response of chat.update method' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
