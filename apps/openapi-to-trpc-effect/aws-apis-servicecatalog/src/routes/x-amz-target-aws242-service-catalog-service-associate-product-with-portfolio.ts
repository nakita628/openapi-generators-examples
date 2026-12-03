import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateProductWithPortfolioInputSchema,
  AssociateProductWithPortfolioOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceAssociateProductWithPortfolioRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceAssociateProductWithPortfolio: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateProductWithPortfolioInputSchema))
    .output(Schema.toStandardSchemaV1(AssociateProductWithPortfolioOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
