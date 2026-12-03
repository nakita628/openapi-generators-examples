import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'PageSize?': type('string'),
      'PageToken?': type('string'),
      TagOptionId: type(TagOptionIdSchema).and(
        type('unknown').describe('The TagOption identifier.'),
      ),
      'ResourceType?': type(ResourceTypeSchema).and(
        type('unknown').describe(
          '<p>The resource type.</p> <ul> <li> <p> <code>Portfolio</code> </p> </li> <li> <p> <code>Product</code> </p> </li> </ul>',
        ),
      ),
    }),
  )
  .output(ListResourcesForTagOptionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
