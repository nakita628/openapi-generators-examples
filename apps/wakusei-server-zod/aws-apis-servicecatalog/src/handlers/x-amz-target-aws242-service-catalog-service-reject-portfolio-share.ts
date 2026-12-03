import { os } from '@orpc/server'
import { RejectPortfolioShareInputSchema, RejectPortfolioShareOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceRejectPortfolioShare = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare',
    description: 'Rejects an offer to share the specified portfolio.',
    successDescription: 'Success',
  })
  .input(RejectPortfolioShareInputSchema)
  .output(RejectPortfolioShareOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
