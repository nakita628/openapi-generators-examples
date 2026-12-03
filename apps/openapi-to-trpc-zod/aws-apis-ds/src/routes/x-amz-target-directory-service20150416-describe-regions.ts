import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeRegionsResultSchema, DirectoryIdSchema, RegionNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeRegionsRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeRegions: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        DirectoryId: z.intersection(
          DirectoryIdSchema,
          z.any().meta({ description: 'The identifier of the directory.' }),
        ),
        RegionName: z
          .intersection(
            RegionNameSchema,
            z
              .any()
              .meta({
                description: 'The name of the Region. For example, <code>us-east-1</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeRegionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
