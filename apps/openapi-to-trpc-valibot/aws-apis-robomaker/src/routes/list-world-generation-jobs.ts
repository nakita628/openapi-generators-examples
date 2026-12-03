import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, ListWorldGenerationJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const listWorldGenerationJobsRouter = t.router({
  postListWorldGenerationJobs: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          filters: v.pipe(
            v.pipe(v.array(FilterSchema), v.length(1)),
            v.description(
              'Optional filters to limit results. You can use <code>status</code> and <code>templateId</code>.',
            ),
          ),
        }),
      ),
    )
    .output(ListWorldGenerationJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
