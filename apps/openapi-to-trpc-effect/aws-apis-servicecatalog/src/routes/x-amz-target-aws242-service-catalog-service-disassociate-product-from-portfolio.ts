import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateProductFromPortfolioInputSchema,
  DisassociateProductFromPortfolioOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDisassociateProductFromPortfolioRouter = t.router(
  {
    postXAmzTargetAWS242ServiceCatalogServiceDisassociateProductFromPortfolio: t.procedure
      .input(Schema.toStandardSchemaV1(DisassociateProductFromPortfolioInputSchema))
      .output(Schema.toStandardSchemaV1(DisassociateProductFromPortfolioOutputSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
