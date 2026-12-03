import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DominantLanguageDetectionJobFilterSchema,
  ListDominantLanguageDetectionJobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListDominantLanguageDetectionJobsRouter = t.router({
  postXAmzTargetComprehend20171127ListDominantLanguageDetectionJobs: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            DominantLanguageDetectionJobFilterSchema,
            z
              .any()
              .meta({
                description:
                  'Filters that jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDominantLanguageDetectionJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
