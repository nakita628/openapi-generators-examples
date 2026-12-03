import { os } from '@orpc/server'
import { CreatePortfolioInputSchema, CreatePortfolioOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceCreatePortfolio = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio',
    description:
      '<p>Creates a portfolio.</p> <p>A delegated admin is authorized to invoke this command.</p>',
    successDescription: 'Success',
  })
  .input(CreatePortfolioInputSchema)
  .output(CreatePortfolioOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
