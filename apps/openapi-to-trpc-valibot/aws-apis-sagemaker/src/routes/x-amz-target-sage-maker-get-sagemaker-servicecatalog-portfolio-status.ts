import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetSagemakerServicecatalogPortfolioStatusInputSchema,
  GetSagemakerServicecatalogPortfolioStatusOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerGetSagemakerServicecatalogPortfolioStatusRouter = t.router({
  postXAmzTargetSageMakerGetSagemakerServicecatalogPortfolioStatus: t.procedure
    .input(GetSagemakerServicecatalogPortfolioStatusInputSchema)
    .output(GetSagemakerServicecatalogPortfolioStatusOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
