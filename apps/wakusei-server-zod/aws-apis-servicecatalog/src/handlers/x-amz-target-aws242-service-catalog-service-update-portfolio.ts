import { os } from '@orpc/server'
import { UpdatePortfolioInputSchema, UpdatePortfolioOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolio = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio',
    description:
      '<p>Updates the specified portfolio.</p> <p>You cannot update a product that was shared with you.</p>',
    successDescription: 'Success',
  })
  .input(UpdatePortfolioInputSchema)
  .output(UpdatePortfolioOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
