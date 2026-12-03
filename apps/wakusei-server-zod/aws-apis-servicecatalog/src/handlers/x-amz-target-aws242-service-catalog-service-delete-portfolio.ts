import { os } from '@orpc/server'
import { DeletePortfolioInputSchema, DeletePortfolioOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDeletePortfolio = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio',
    description:
      '<p>Deletes the specified portfolio.</p> <p>You cannot delete a portfolio if it was shared with you or if it has associated products, users, constraints, or shared accounts.</p> <p>A delegated admin is authorized to invoke this command.</p>',
    successDescription: 'Success',
  })
  .input(DeletePortfolioInputSchema)
  .output(DeletePortfolioOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
