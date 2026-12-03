import { os } from '@orpc/server'
import {
  GetSagemakerServicecatalogPortfolioStatusInputSchema,
  GetSagemakerServicecatalogPortfolioStatusOutputSchema,
} from '../components'

export const postXAmzTargetSageMakerGetSagemakerServicecatalogPortfolioStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus',
    description:
      'Gets the status of Service Catalog in SageMaker. Service Catalog is used to create SageMaker projects.',
    successDescription: 'Success',
  })
  .input(GetSagemakerServicecatalogPortfolioStatusInputSchema)
  .output(GetSagemakerServicecatalogPortfolioStatusOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
