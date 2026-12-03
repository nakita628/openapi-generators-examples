import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsChannelSchema, DefsOkTrueSchema, DefsTsSchema, ObjsMessageSchema } from '../components'

const t = initTRPC.create()

export const chatPostMessageRouter = t.router({
  postChatPostMessage: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            channel: DefsChannelSchema,
            message: ObjsMessageSchema,
            ok: DefsOkTrueSchema,
            ts: DefsTsSchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['channel', 'message', 'ok', 'ts'].includes(key)),
            ),
          )
          .annotate({ description: 'Schema for successful response of chat.postMessage method' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
