import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListTagOptionsFiltersSchema, ListTagOptionsOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceListTagOptions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions',
    description: 'Lists the specified TagOptions or all TagOptions.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      PageSize: v.optional(v.string()),
      PageToken: v.optional(v.string()),
      Filters: v.optional(
        v.intersect([
          ListTagOptionsFiltersSchema,
          v.pipe(
            v.any(),
            v.description(
              'The search filters. If no search filters are specified, the output includes all TagOptions.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListTagOptionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
