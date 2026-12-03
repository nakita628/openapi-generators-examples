import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeRegionsResultSchema, DirectoryIdSchema, RegionNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeRegionsRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeRegions: t.procedure
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        DirectoryId: v.intersect([
          DirectoryIdSchema,
          v.pipe(v.any(), v.description('The identifier of the directory.')),
        ]),
        RegionName: v.optional(
          v.intersect([
            RegionNameSchema,
            v.pipe(
              v.any(),
              v.description('The name of the Region. For example, <code>us-east-1</code>.'),
            ),
          ]),
        ),
      }),
    )
    .output(DescribeRegionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
