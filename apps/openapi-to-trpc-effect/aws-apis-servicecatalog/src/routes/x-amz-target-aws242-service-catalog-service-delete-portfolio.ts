import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeletePortfolioInputSchema, DeletePortfolioOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDeletePortfolioRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDeletePortfolio: t.procedure
    .input(Schema.toStandardSchemaV1(DeletePortfolioInputSchema))
    .output(Schema.toStandardSchemaV1(DeletePortfolioOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
