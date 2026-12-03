import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UALookupResponseSchema } from '../components'

const t = initTRPC.create()

export const uaLookupRouter = t.router({
  getUaLookup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ua: Schema.String,
          'ua-version': Schema.optionalKey(Schema.String),
          'ua-platform': Schema.optionalKey(Schema.String),
          'ua-platform-version': Schema.optionalKey(Schema.String),
          'ua-mobile': Schema.optionalKey(Schema.String),
          'device-model': Schema.optionalKey(Schema.String),
          'device-brand': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UALookupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
