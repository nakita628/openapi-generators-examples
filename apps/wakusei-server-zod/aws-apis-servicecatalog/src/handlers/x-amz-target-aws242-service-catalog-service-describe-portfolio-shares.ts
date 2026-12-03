import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribePortfolioShareTypeSchema,
  DescribePortfolioSharesOutputSchema,
  IdSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioShares = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares',
    description:
      '<p>Returns a summary of each of the portfolio shares that were created for the specified portfolio.</p> <p>You can use this API to determine which accounts or organizational nodes this portfolio have been shared, whether the recipient entity has imported the share, and whether TagOptions are included with the share.</p> <p>The <code>PortfolioId</code> and <code>Type</code> parameters are both required.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      PageSize: z.string().exactOptional(),
      PageToken: z.string().exactOptional(),
      PortfolioId: z.intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier of the portfolio for which shares will be retrieved.',
          }),
      ),
      Type: z.intersection(
        DescribePortfolioShareTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of portfolio share to summarize. This field acts as a filter on the type of portfolio share, which can be one of the following:</p> <p>1. <code>ACCOUNT</code> - Represents an external account to account share.</p> <p>2. <code>ORGANIZATION</code> - Represents a share to an organization. This share is available to every account in the organization.</p> <p>3. <code>ORGANIZATIONAL_UNIT</code> - Represents a share to an organizational unit.</p> <p>4. <code>ORGANIZATION_MEMBER_ACCOUNT</code> - Represents a share to an account in the organization.</p>',
          }),
      ),
    }),
  )
  .output(DescribePortfolioSharesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
