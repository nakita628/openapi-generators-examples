import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EnableSagemakerServicecatalogPortfolioInputSchema,
  EnableSagemakerServicecatalogPortfolioOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerEnableSagemakerServicecatalogPortfolioRouter = t.router({
  postXAmzTargetSageMakerEnableSagemakerServicecatalogPortfolio: t.procedure
    .input(Schema.toStandardSchemaV1(EnableSagemakerServicecatalogPortfolioInputSchema))
    .output(Schema.toStandardSchemaV1(EnableSagemakerServicecatalogPortfolioOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
