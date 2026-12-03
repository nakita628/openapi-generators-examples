import { os } from '@orpc/server'
import { DeletePortfolioShareInputSchema, DeletePortfolioShareOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDeletePortfolioShare = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare',
    description:
      '<p>Stops sharing the specified portfolio with the specified account or organization node. Shares to an organization node can only be deleted by the management account of an organization or by a delegated administrator.</p> <p>Note that if a delegated admin is de-registered, portfolio shares created from that account are removed.</p>',
    successDescription: 'Success',
  })
  .input(DeletePortfolioShareInputSchema)
  .output(DeletePortfolioShareOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
