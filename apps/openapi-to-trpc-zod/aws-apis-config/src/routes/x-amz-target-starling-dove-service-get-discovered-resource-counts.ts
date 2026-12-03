import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetDiscoveredResourceCountsResponseSchema, ResourceTypesSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetDiscoveredResourceCountsRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetDiscoveredResourceCounts: t.procedure
    .input(
      z.object({
        limit: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceTypes: z
          .intersection(
            ResourceTypesSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The comma-separated list that specifies the resource types that you want Config to return (for example, <code>"AWS::EC2::Instance"</code>, <code>"AWS::IAM::User"</code>).</p> <p>If a value for <code>resourceTypes</code> is not specified, Config returns all resource types that Config is recording in the region for your account.</p> <note> <p>If the configuration recorder is turned off, Config returns an empty list of <a>ResourceCount</a> objects. If the configuration recorder is not recording a specific resource type (for example, S3 buckets), that resource type is not returned in the list of <a>ResourceCount</a> objects.</p> </note>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetDiscoveredResourceCountsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
