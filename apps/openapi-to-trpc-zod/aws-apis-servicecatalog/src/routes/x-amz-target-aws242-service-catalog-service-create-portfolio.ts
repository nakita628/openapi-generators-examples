import { initTRPC, TRPCError } from '@trpc/server'
import { CreatePortfolioInputSchema, CreatePortfolioOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceCreatePortfolioRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceCreatePortfolio: t.procedure
    .input(CreatePortfolioInputSchema)
    .output(CreatePortfolioOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
