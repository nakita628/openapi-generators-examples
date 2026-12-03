import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AcceptLanguageSchema,
  ListAcceptedPortfolioSharesOutputSchema,
  PortfolioShareTypeSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceListAcceptedPortfolioShares = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares',
    description:
      'Lists all imported portfolios for which account-to-account shares were accepted by this account. By specifying the <code>PortfolioShareType</code>, you can list portfolios for which organizational shares were accepted by this account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      PageSize: z.string().exactOptional(),
      PageToken: z.string().exactOptional(),
      AcceptLanguage: z
        .intersection(
          AcceptLanguageSchema,
          z
            .any()
            .meta({
              description:
                '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
            }),
        )
        .exactOptional(),
      PortfolioShareType: z
        .intersection(
          PortfolioShareTypeSchema,
          z
            .any()
            .meta({
              description:
                '<p>The type of shared portfolios to list. The default is to list imported portfolios.</p> <ul> <li> <p> <code>AWS_ORGANIZATIONS</code> - List portfolios accepted and shared via organizational sharing by the management account or delegated administrator of your organization.</p> </li> <li> <p> <code>AWS_SERVICECATALOG</code> - Deprecated type.</p> </li> <li> <p> <code>IMPORTED</code> - List imported portfolios that have been accepted and shared through account-to-account sharing.</p> </li> </ul>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListAcceptedPortfolioSharesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
