import { initTRPC, TRPCError } from '@trpc/server'
import { DeletePortfolioInputSchema, DeletePortfolioOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDeletePortfolioRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDeletePortfolio: t.procedure
    .input(DeletePortfolioInputSchema)
    .output(DeletePortfolioOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
