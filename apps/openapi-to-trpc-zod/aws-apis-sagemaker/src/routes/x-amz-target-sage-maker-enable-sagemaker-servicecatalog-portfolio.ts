import { initTRPC, TRPCError } from '@trpc/server'
import {
  EnableSagemakerServicecatalogPortfolioInputSchema,
  EnableSagemakerServicecatalogPortfolioOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerEnableSagemakerServicecatalogPortfolioRouter = t.router({
  postXAmzTargetSageMakerEnableSagemakerServicecatalogPortfolio: t.procedure
    .input(EnableSagemakerServicecatalogPortfolioInputSchema)
    .output(EnableSagemakerServicecatalogPortfolioOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
