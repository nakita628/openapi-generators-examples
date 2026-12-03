import { os } from '@orpc/server'
import { type } from 'arktype'
import { AcceptLanguageSchema, ListServiceActionsOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceListServiceActions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions',
    description: 'Lists all self-service actions.',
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
    }),
  )
  .output(ListServiceActionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
