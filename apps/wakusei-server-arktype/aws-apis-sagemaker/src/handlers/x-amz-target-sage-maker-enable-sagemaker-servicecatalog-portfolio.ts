import { os } from '@orpc/server'
import {
  EnableSagemakerServicecatalogPortfolioInputSchema,
  EnableSagemakerServicecatalogPortfolioOutputSchema,
} from '../components'

export const postXAmzTargetSageMakerEnableSagemakerServicecatalogPortfolio = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio',
    description:
      'Enables using Service Catalog in SageMaker. Service Catalog is used to create SageMaker projects.',
    successDescription: 'Success',
  })
  .input(EnableSagemakerServicecatalogPortfolioInputSchema)
  .output(EnableSagemakerServicecatalogPortfolioOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
