import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListTagOptionsFiltersSchema, ListTagOptionsOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceListTagOptions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions',
    description: 'Lists the specified TagOptions or all TagOptions.',
    successDescription: 'Success',
  })
  .input(
    type({
      'PageSize?': type('string'),
      'PageToken?': type('string'),
      'Filters?': type(ListTagOptionsFiltersSchema).and(
        type('unknown').describe(
          'The search filters. If no search filters are specified, the output includes all TagOptions.',
        ),
      ),
    }),
  )
  .output(ListTagOptionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
