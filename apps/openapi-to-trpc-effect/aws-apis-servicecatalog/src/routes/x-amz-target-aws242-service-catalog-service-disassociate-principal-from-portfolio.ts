import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociatePrincipalFromPortfolioInputSchema,
  DisassociatePrincipalFromPortfolioOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDisassociatePrincipalFromPortfolioRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceDisassociatePrincipalFromPortfolio: t.procedure
      .input(Schema.toStandardSchemaV1(DisassociatePrincipalFromPortfolioInputSchema))
      .output(Schema.toStandardSchemaV1(DisassociatePrincipalFromPortfolioOutputSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
