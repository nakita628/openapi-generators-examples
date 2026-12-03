import { initTRPC, TRPCError } from '@trpc/server'
import { AcceptPortfolioShareInputSchema, AcceptPortfolioShareOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceAcceptPortfolioShareRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceAcceptPortfolioShare: t.procedure
    .input(AcceptPortfolioShareInputSchema)
    .output(AcceptPortfolioShareOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
