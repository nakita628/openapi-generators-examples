import { os } from '@orpc/server'
import {
  AssociateProductWithPortfolioInputSchema,
  AssociateProductWithPortfolioOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceAssociateProductWithPortfolio = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio',
    description:
      '<p>Associates the specified product with the specified portfolio.</p> <p>A delegated admin is authorized to invoke this command.</p>',
    successDescription: 'Success',
  })
  .input(AssociateProductWithPortfolioInputSchema)
  .output(AssociateProductWithPortfolioOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
