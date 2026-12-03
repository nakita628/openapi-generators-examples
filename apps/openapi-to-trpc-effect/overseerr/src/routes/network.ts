import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProductionCompanySchema } from '../components'

const t = initTRPC.create()

export const networkRouter = t.router({
  getNetworkNetworkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.Number.annotate({ jsonSchemaExamples: [1] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductionCompanySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
