import { os } from '@orpc/server'
import * as z from 'zod'
import { AcceptLanguageSchema, IdSchema, ListPortfoliosForProductOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceListPortfoliosForProduct = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct',
    description: 'Lists all portfolios that the specified product is associated with.',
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
      ProductId: z.intersection(IdSchema, z.any().meta({ description: 'The product identifier.' })),
    }),
  )
  .output(ListPortfoliosForProductOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
