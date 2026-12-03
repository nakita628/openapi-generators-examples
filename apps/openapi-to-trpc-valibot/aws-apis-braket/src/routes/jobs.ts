import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SearchJobsFilterSchema, SearchJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  postJobs: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        filters: v.pipe(
          v.pipe(v.array(SearchJobsFilterSchema), v.minLength(0), v.maxLength(10)),
          v.description('The filter values to use when searching for a job.'),
        ),
      }),
    )
    .output(SearchJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
