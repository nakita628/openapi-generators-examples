import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeUpdateDirectoryResultSchema,
  DirectoryIdSchema,
  RegionNameSchema,
  UpdateTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeUpdateDirectoryRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeUpdateDirectory: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        DirectoryId: z.intersection(
          DirectoryIdSchema,
          z.any().meta({ description: ' The unique identifier of the directory. ' }),
        ),
        UpdateType: z.intersection(
          UpdateTypeSchema,
          z
            .any()
            .meta({ description: ' The type of updates you want to describe for the directory. ' }),
        ),
        RegionName: z
          .intersection(
            RegionNameSchema,
            z.any().meta({ description: ' The name of the Region. ' }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeUpdateDirectoryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
