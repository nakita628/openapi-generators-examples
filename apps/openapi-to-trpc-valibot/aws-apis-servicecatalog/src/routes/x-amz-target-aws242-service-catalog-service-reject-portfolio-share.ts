import { initTRPC, TRPCError } from '@trpc/server'
import { RejectPortfolioShareInputSchema, RejectPortfolioShareOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceRejectPortfolioShareRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceRejectPortfolioShare: t.procedure
    .input(RejectPortfolioShareInputSchema)
    .output(RejectPortfolioShareOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
