import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeJobsRequestFiltersJobIDsSchema,
  DescribeJobsResponseSchema,
  ISO8601DatetimeStringSchema,
} from '../components'

const t = initTRPC.create()

export const DescribeJobsRouter = t.router({
  postDescribeJobs: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .object({
            fromDate: z
              .intersection(
                ISO8601DatetimeStringSchema,
                z.any().meta({ description: 'Request to describe Job log filters by date.' }),
              )
              .exactOptional(),
            jobIDs: z
              .intersection(
                DescribeJobsRequestFiltersJobIDsSchema,
                z.any().meta({ description: 'Request to describe Job log filters by job ID.' }),
              )
              .exactOptional(),
            toDate: z
              .intersection(
                ISO8601DatetimeStringSchema,
                z.any().meta({ description: 'Request to describe job log items by last date.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Request to describe Job log filters.' })
          .exactOptional(),
      }),
    )
    .output(DescribeJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
