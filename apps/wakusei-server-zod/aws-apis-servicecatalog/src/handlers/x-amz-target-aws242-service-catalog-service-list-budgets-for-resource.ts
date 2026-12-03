import { os } from '@orpc/server'
import * as z from 'zod'
import { AcceptLanguageSchema, IdSchema, ListBudgetsForResourceOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceListBudgetsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource',
    description: 'Lists all the budgets associated to the specified resource.',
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
      ResourceId: z.intersection(
        IdSchema,
        z.any().meta({ description: 'The resource identifier.' }),
      ),
    }),
  )
  .output(ListBudgetsForResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
