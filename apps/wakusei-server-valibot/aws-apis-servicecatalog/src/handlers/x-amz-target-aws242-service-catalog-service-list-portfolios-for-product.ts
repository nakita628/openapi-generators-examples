import { os } from '@orpc/server'
import * as v from 'valibot'
import { AcceptLanguageSchema, IdSchema, ListPortfoliosForProductOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceListPortfoliosForProduct = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct',
    description: 'Lists all portfolios that the specified product is associated with.',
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
      ProductId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The product identifier.'))]),
    }),
  )
  .output(ListPortfoliosForProductOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
