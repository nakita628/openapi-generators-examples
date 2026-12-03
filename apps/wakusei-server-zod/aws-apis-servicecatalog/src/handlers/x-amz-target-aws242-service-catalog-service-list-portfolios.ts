import { os } from '@orpc/server'
import * as z from 'zod'
import { AcceptLanguageSchema, ListPortfoliosOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceListPortfolios = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios',
    description: 'Lists all portfolios in the catalog.',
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
    }),
  )
  .output(ListPortfoliosOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
