import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        NextToken: v.optional(v.string()),
        DirectoryId: v.intersect([
          DirectoryIdSchema,
          v.pipe(v.any(), v.description(' The unique identifier of the directory. ')),
        ]),
        UpdateType: v.intersect([
          UpdateTypeSchema,
          v.pipe(
            v.any(),
            v.description(' The type of updates you want to describe for the directory. '),
          ),
        ]),
        RegionName: v.optional(
          v.intersect([
            RegionNameSchema,
            v.pipe(v.any(), v.description(' The name of the Region. ')),
          ]),
        ),
      }),
    )
    .output(DescribeUpdateDirectoryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
