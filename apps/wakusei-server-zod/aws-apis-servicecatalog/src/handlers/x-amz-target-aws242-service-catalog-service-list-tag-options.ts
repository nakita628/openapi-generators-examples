import { os } from '@orpc/server'
import * as z from 'zod'
import { ListTagOptionsFiltersSchema, ListTagOptionsOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceListTagOptions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions',
    description: 'Lists the specified TagOptions or all TagOptions.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      PageSize: z.string().exactOptional(),
      PageToken: z.string().exactOptional(),
      Filters: z
        .intersection(
          ListTagOptionsFiltersSchema,
          z
            .any()
            .meta({
              description:
                'The search filters. If no search filters are specified, the output includes all TagOptions.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListTagOptionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
