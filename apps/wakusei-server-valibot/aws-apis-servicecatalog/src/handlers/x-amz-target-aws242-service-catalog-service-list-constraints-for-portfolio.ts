import { os } from '@orpc/server'
import * as v from 'valibot'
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
      PortfolioId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The portfolio identifier.')),
      ]),
      ProductId: v.optional(
        v.intersect([IdSchema, v.pipe(v.any(), v.description('The product identifier.'))]),
      ),
    }),
  )
  .output(ListConstraintsForPortfolioOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
