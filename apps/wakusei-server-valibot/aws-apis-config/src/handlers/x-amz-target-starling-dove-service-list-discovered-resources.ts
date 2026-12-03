import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BooleanSchema,
  ListDiscoveredResourcesResponseSchema,
  ResourceIdListSchema,
  ResourceNameSchema,
  ResourceTypeSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceListDiscoveredResources = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.ListDiscoveredResources',
    description:
      '<p>Accepts a resource type and returns a list of resource identifiers for the resources of that type. A resource identifier includes the resource type, ID, and (if available) the custom resource name. The results consist of resources that Config has discovered, including those that Config is not currently recording. You can narrow the results to include only resources that have specific resource IDs or a resource name.</p> <note> <p>You can specify either resource IDs or a resource name, but not both, in the same request.</p> </note> <p>The response is paginated. By default, Config lists 100 resource identifiers on each page. You can customize this number with the <code>limit</code> parameter. The response includes a <code>nextToken</code> string. To get the next page of results, run the request again and specify the string for the <code>nextToken</code> parameter.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      limit: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description('The type of resources that you want Config to list in the response.'),
        ),
      ]),
      resourceIds: v.optional(
        v.intersect([
          ResourceIdListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The IDs of only those resources that you want Config to list in the response. If you do not specify this parameter, Config lists all resources of the specified type that it has discovered. You can list a minimum of 1 resourceID and a maximum of 20 resourceIds.',
            ),
          ),
        ]),
      ),
      resourceName: v.optional(
        v.intersect([
          ResourceNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The custom name of only those resources that you want Config to list in the response. If you do not specify this parameter, Config lists all resources of the specified type that it has discovered.',
            ),
          ),
        ]),
      ),
      includeDeletedResources: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether Config includes deleted resources in the results. By default, deleted resources are not included.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListDiscoveredResourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
