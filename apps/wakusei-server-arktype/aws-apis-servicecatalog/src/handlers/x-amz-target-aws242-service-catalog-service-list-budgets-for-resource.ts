import { os } from '@orpc/server'
import { type } from 'arktype'
import { AcceptLanguageSchema, IdSchema, ListBudgetsForResourceOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceListBudgetsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource',
    description: 'Lists all the budgets associated to the specified resource.',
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
      ResourceId: type(IdSchema).and(type('unknown').describe('The resource identifier.')),
    }),
  )
  .output(ListBudgetsForResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
