import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreatePortfolioShareInputSchema, CreatePortfolioShareOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceCreatePortfolioShareRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceCreatePortfolioShare: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePortfolioShareInputSchema))
    .output(Schema.toStandardSchemaV1(CreatePortfolioShareOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
