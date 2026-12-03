import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApiKeyParamSchema, FilterParamSchema, UMPRNResponseSchema } from '../components'

const t = initTRPC.create()

export const umprnRouter = t.router({
  getUmprnUmprn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          umprn: Schema.String,
          api_key: Schema.optionalKey(ApiKeyParamSchema),
          filter: Schema.optionalKey(FilterParamSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UMPRNResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
