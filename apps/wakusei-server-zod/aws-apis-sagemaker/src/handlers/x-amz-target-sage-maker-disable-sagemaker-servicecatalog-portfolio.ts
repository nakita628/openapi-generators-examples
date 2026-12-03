import { os } from '@orpc/server'
import {
  DisableSagemakerServicecatalogPortfolioInputSchema,
  DisableSagemakerServicecatalogPortfolioOutputSchema,
} from '../components'

export const postXAmzTargetSageMakerDisableSagemakerServicecatalogPortfolio = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio',
    description:
      'Disables using Service Catalog in SageMaker. Service Catalog is used to create SageMaker projects.',
    successDescription: 'Success',
  })
  .input(DisableSagemakerServicecatalogPortfolioInputSchema)
  .output(DisableSagemakerServicecatalogPortfolioOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
