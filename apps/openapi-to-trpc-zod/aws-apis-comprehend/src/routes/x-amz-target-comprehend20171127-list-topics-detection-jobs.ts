import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListTopicsDetectionJobsResponseSchema,
  TopicsDetectionJobFilterSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListTopicsDetectionJobsRouter = t.router({
  postXAmzTargetComprehend20171127ListTopicsDetectionJobs: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            TopicsDetectionJobFilterSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the jobs that are returned. Jobs can be filtered on their name, status, or the date and time that they were submitted. You can set only one filter at a time.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTopicsDetectionJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
