import { os } from '@orpc/server'
import { DescribePortfolioInputSchema, DescribePortfolioOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDescribePortfolio = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio',
    description:
      '<p>Gets information about the specified portfolio.</p> <p>A delegated admin is authorized to invoke this command.</p>',
    successDescription: 'Success',
  })
  .input(DescribePortfolioInputSchema)
  .output(DescribePortfolioOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
