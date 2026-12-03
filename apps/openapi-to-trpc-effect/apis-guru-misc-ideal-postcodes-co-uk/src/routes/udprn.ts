import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApiKeyParamSchema, FilterParamSchema, UDPRNResponseSchema } from '../components'

const t = initTRPC.create()

export const udprnRouter = t.router({
  getUdprnUdprn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          udprn: Schema.String,
          api_key: Schema.optionalKey(ApiKeyParamSchema),
          filter: Schema.optionalKey(FilterParamSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UDPRNResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
