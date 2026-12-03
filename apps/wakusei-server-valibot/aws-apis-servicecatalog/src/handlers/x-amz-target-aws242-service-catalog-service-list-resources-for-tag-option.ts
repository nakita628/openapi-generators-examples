import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      PageSize: v.optional(v.string()),
      PageToken: v.optional(v.string()),
      TagOptionId: v.intersect([
        TagOptionIdSchema,
        v.pipe(v.any(), v.description('The TagOption identifier.')),
      ]),
      ResourceType: v.optional(
        v.intersect([
          ResourceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The resource type.</p> <ul> <li> <p> <code>Portfolio</code> </p> </li> <li> <p> <code>Product</code> </p> </li> </ul>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListResourcesForTagOptionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
