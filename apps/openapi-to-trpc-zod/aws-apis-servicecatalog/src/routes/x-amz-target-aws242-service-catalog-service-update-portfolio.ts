import { initTRPC, TRPCError } from '@trpc/server'
import { UpdatePortfolioInputSchema, UpdatePortfolioOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolio: t.procedure
    .input(UpdatePortfolioInputSchema)
    .output(UpdatePortfolioOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
