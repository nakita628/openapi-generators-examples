import { os } from '@orpc/server'
import * as v from 'valibot'
import { AcceptLanguageSchema, ListPortfoliosOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceListPortfolios = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios',
    description: 'Lists all portfolios in the catalog.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      PageSize: v.optional(v.string()),
      PageToken: v.optional(v.string()),
      AcceptLanguage: v.optional(
        v.intersect([
          AcceptLanguageSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListPortfoliosOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
