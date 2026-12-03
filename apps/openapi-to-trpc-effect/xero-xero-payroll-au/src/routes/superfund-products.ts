import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SuperFundProductsSchema } from '../components'

const t = initTRPC.create()

export const SuperfundProductsRouter = t.router({
  getSuperfundProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ABN: Schema.optionalKey(Schema.String),
          USI: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuperFundProductsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
