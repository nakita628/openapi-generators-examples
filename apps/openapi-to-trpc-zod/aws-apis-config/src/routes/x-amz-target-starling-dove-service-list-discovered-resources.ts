import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        limit: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceType: z.intersection(
          ResourceTypeSchema,
          z
            .any()
            .meta({
              description: 'The type of resources that you want Config to list in the response.',
            }),
        ),
        resourceIds: z
          .intersection(
            ResourceIdListSchema,
            z
              .any()
              .meta({
                description:
                  'The IDs of only those resources that you want Config to list in the response. If you do not specify this parameter, Config lists all resources of the specified type that it has discovered. You can list a minimum of 1 resourceID and a maximum of 20 resourceIds.',
              }),
          )
          .exactOptional(),
        resourceName: z
          .intersection(
            ResourceNameSchema,
            z
              .any()
              .meta({
                description:
                  'The custom name of only those resources that you want Config to list in the response. If you do not specify this parameter, Config lists all resources of the specified type that it has discovered.',
              }),
          )
          .exactOptional(),
        includeDeletedResources: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies whether Config includes deleted resources in the results. By default, deleted resources are not included.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDiscoveredResourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
