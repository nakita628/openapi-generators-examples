import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SearchJobsFilterSchema, SearchJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  postJobs: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .array(SearchJobsFilterSchema)
          .min(0)
          .max(10)
          .meta({ description: 'The filter values to use when searching for a job.' }),
      }),
    )
    .output(SearchJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
