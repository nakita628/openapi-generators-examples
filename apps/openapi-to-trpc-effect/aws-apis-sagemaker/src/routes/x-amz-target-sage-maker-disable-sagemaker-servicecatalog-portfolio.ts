import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisableSagemakerServicecatalogPortfolioInputSchema,
  DisableSagemakerServicecatalogPortfolioOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDisableSagemakerServicecatalogPortfolioRouter = t.router({
  postXAmzTargetSageMakerDisableSagemakerServicecatalogPortfolio: t.procedure
    .input(Schema.toStandardSchemaV1(DisableSagemakerServicecatalogPortfolioInputSchema))
    .output(Schema.toStandardSchemaV1(DisableSagemakerServicecatalogPortfolioOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
