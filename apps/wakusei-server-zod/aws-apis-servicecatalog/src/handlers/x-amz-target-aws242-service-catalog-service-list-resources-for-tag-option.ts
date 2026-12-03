import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListResourcesForTagOptionOutputSchema,
  ResourceTypeSchema,
  TagOptionIdSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceListResourcesForTagOption = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption',
    description: 'Lists the resources associated with the specified TagOption.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      PageSize: z.string().exactOptional(),
      PageToken: z.string().exactOptional(),
      TagOptionId: z.intersection(
        TagOptionIdSchema,
        z.any().meta({ description: 'The TagOption identifier.' }),
      ),
      ResourceType: z
        .intersection(
          ResourceTypeSchema,
          z
            .any()
            .meta({
              description:
                '<p>The resource type.</p> <ul> <li> <p> <code>Portfolio</code> </p> </li> <li> <p> <code>Product</code> </p> </li> </ul>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListResourcesForTagOptionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
