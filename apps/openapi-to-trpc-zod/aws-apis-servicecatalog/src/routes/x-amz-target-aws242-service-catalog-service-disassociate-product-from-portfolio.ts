import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateProductFromPortfolioInputSchema,
  DisassociateProductFromPortfolioOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDisassociateProductFromPortfolioRouter = t.router(
  {
    postXAmzTargetAWS242ServiceCatalogServiceDisassociateProductFromPortfolio: t.procedure
      .input(DisassociateProductFromPortfolioInputSchema)
      .output(DisassociateProductFromPortfolioOutputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
