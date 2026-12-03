import { initTRPC, TRPCError } from '@trpc/server'
import { DeletePortfolioShareInputSchema, DeletePortfolioShareOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDeletePortfolioShareRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDeletePortfolioShare: t.procedure
    .input(DeletePortfolioShareInputSchema)
    .output(DeletePortfolioShareOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
