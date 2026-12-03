import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreatePortfolioInputSchema, CreatePortfolioOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceCreatePortfolioRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceCreatePortfolio: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePortfolioInputSchema))
    .output(Schema.toStandardSchemaV1(CreatePortfolioOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
