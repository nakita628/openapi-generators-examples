import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetSagemakerServicecatalogPortfolioStatusInputSchema,
  GetSagemakerServicecatalogPortfolioStatusOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerGetSagemakerServicecatalogPortfolioStatusRouter = t.router({
  postXAmzTargetSageMakerGetSagemakerServicecatalogPortfolioStatus: t.procedure
    .input(Schema.toStandardSchemaV1(GetSagemakerServicecatalogPortfolioStatusInputSchema))
    .output(Schema.toStandardSchemaV1(GetSagemakerServicecatalogPortfolioStatusOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
