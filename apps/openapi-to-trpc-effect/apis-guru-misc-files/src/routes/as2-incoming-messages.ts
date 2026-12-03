import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { As2IncomingMessageEntitySchema } from '../components'

const t = initTRPC.create()

export const as2IncomingMessagesRouter = t.router({
  getAs2IncomingMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          sort_by: Schema.optionalKey(Schema.Struct({})),
          filter: Schema.optionalKey(Schema.Struct({})),
          filter_gt: Schema.optionalKey(Schema.Struct({})),
          filter_gteq: Schema.optionalKey(Schema.Struct({})),
          filter_like: Schema.optionalKey(Schema.Struct({})),
          filter_lt: Schema.optionalKey(Schema.Struct({})),
          filter_lteq: Schema.optionalKey(Schema.Struct({})),
          as2_partner_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(As2IncomingMessageEntitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
