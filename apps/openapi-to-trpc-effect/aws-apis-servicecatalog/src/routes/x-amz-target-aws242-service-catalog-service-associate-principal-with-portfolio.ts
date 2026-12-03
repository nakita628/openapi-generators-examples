import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociatePrincipalWithPortfolioInputSchema,
  AssociatePrincipalWithPortfolioOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceAssociatePrincipalWithPortfolioRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceAssociatePrincipalWithPortfolio: t.procedure
    .input(Schema.toStandardSchemaV1(AssociatePrincipalWithPortfolioInputSchema))
    .output(Schema.toStandardSchemaV1(AssociatePrincipalWithPortfolioOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
