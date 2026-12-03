import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BooleanSchema,
  ListDiscoveredResourcesResponseSchema,
  ResourceIdListSchema,
  ResourceNameSchema,
  ResourceTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceListDiscoveredResourcesRouter = t.router({
  postXAmzTargetStarlingDoveServiceListDiscoveredResources: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
