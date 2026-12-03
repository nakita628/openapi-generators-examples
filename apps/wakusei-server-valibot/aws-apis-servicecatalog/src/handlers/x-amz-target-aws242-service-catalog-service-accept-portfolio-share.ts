import { os } from '@orpc/server'
import { AcceptPortfolioShareInputSchema, AcceptPortfolioShareOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceAcceptPortfolioShare = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare',
    description: 'Accepts an offer to share the specified portfolio.',
    successDescription: 'Success',
  })
  .input(AcceptPortfolioShareInputSchema)
  .output(AcceptPortfolioShareOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
