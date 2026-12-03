import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsChannelSchema, DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const chatGetPermalinkRouter = t.router({
  getChatGetPermalink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ token: Schema.String, channel: Schema.String, message_ts: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            channel: DefsChannelSchema,
            ok: DefsOkTrueSchema,
            permalink: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['channel', 'ok', 'permalink'].includes(key)),
            ),
          )
          .annotate({ description: 'Schema for successful response chat.getPermalink' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
