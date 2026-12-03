import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { HLRLookupResponseSchema } from '../components'

const t = initTRPC.create()

export const hlrLookupRouter = t.router({
  getHlrLookup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ number: Schema.String, 'country-code': Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HLRLookupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
