import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'PageSize?': type('string'),
      'PageToken?': type('string'),
      'AcceptLanguage?': type(AcceptLanguageSchema).and(
        type('unknown').describe(
          '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        ),
      ),
      PortfolioId: type(IdSchema).and(type('unknown').describe('The portfolio identifier.')),
      'ProductId?': type(IdSchema).and(type('unknown').describe('The product identifier.')),
    }),
  )
  .output(ListConstraintsForPortfolioOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
