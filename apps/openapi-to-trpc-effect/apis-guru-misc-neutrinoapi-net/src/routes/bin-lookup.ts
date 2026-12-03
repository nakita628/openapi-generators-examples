import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BINLookupResponseSchema } from '../components'

const t = initTRPC.create()

export const binLookupRouter = t.router({
  getBinLookup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bin-number': Schema.String,
          'customer-ip': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BINLookupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
