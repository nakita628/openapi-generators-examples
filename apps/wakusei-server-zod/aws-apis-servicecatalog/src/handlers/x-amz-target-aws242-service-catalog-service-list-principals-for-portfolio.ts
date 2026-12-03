import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AcceptLanguageSchema,
  IdSchema,
  ListPrincipalsForPortfolioOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceListPrincipalsForPortfolio = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio',
    description:
      'Lists all <code>PrincipalARN</code>s and corresponding <code>PrincipalType</code>s associated with the specified portfolio.',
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
      PortfolioId: z.intersection(
        IdSchema,
        z.any().meta({ description: 'The portfolio identifier.' }),
      ),
    }),
  )
  .output(ListPrincipalsForPortfolioOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
