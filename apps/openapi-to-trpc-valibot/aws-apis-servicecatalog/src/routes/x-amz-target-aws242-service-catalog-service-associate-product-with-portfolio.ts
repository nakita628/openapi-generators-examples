import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateProductWithPortfolioInputSchema,
  AssociateProductWithPortfolioOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceAssociateProductWithPortfolioRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceAssociateProductWithPortfolio: t.procedure
    .input(AssociateProductWithPortfolioInputSchema)
    .output(AssociateProductWithPortfolioOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
