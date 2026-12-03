import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeImportTasksFilterListSchema,
  DescribeImportTasksResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101DescribeImportTasksRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101DescribeImportTasks: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .intersection(
            DescribeImportTasksFilterListSchema,
            z
              .any()
              .meta({
                description:
                  "An array of name-value pairs that you provide to filter the results for the <code>DescribeImportTask</code> request to a specific subset of results. Currently, wildcard values aren't supported for filters.",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeImportTasksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
