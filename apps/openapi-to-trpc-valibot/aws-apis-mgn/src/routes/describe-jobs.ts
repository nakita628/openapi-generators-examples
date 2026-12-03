import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeJobsRequestFiltersJobIDsSchema,
  DescribeJobsResponseSchema,
  ISO8601DatetimeStringSchema,
} from '../components'

const t = initTRPC.create()

export const DescribeJobsRouter = t.router({
  postDescribeJobs: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          filters: v.pipe(
            v.partial(
              v.object({
                fromDate: v.intersect([
                  ISO8601DatetimeStringSchema,
                  v.pipe(v.any(), v.description('Request to describe Job log filters by date.')),
                ]),
                jobIDs: v.intersect([
                  DescribeJobsRequestFiltersJobIDsSchema,
                  v.pipe(v.any(), v.description('Request to describe Job log filters by job ID.')),
                ]),
                toDate: v.intersect([
                  ISO8601DatetimeStringSchema,
                  v.pipe(v.any(), v.description('Request to describe job log items by last date.')),
                ]),
              }),
            ),
            v.description('Request to describe Job log filters.'),
          ),
        }),
      ),
    )
    .output(DescribeJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
