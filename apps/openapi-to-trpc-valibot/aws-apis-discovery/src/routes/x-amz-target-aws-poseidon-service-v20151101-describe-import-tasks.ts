import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeImportTasksFilterListSchema,
  DescribeImportTasksResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101DescribeImportTasksRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101DescribeImportTasks: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          filters: v.intersect([
            DescribeImportTasksFilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                "An array of name-value pairs that you provide to filter the results for the <code>DescribeImportTask</code> request to a specific subset of results. Currently, wildcard values aren't supported for filters.",
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeImportTasksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
