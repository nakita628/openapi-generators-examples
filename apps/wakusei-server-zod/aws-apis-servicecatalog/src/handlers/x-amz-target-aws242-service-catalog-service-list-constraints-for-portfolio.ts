import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AcceptLanguageSchema,
  IdSchema,
  ListConstraintsForPortfolioOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceListConstraintsForPortfolio = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio',
    description: 'Lists the constraints for the specified portfolio and product.',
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
      ProductId: z
        .intersection(IdSchema, z.any().meta({ description: 'The product identifier.' }))
        .exactOptional(),
    }),
  )
  .output(ListConstraintsForPortfolioOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
