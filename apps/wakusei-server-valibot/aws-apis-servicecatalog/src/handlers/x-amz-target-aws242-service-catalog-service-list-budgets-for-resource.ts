import { os } from '@orpc/server'
import * as v from 'valibot'
import { AcceptLanguageSchema, IdSchema, ListBudgetsForResourceOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceListBudgetsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource',
    description: 'Lists all the budgets associated to the specified resource.',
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
      ResourceId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The resource identifier.')),
      ]),
    }),
  )
  .output(ListBudgetsForResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
