import { os } from '@orpc/server'
import { type } from 'arktype'
import { AcceptLanguageSchema, IdSchema, ListPortfoliosForProductOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceListPortfoliosForProduct = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct',
    description: 'Lists all portfolios that the specified product is associated with.',
    successDescription: 'Success',
  })
  .input(
    type({
      'PageSize?': type('string'),
      'PageToken?': type('string'),
      'AcceptLanguage?': type(AcceptLanguageSchema).and(
        type('unknown').describe(
          '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        ),
      ),
      ProductId: type(IdSchema).and(type('unknown').describe('The product identifier.')),
    }),
  )
  .output(ListPortfoliosForProductOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
