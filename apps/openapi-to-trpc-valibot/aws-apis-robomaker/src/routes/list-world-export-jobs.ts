import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, ListWorldExportJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const listWorldExportJobsRouter = t.router({
  postListWorldExportJobs: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          filters: v.pipe(
            v.pipe(v.array(FilterSchema), v.length(1)),
            v.description(
              'Optional filters to limit results. You can use <code>generationJobId</code> and <code>templateId</code>.',
            ),
          ),
        }),
      ),
    )
    .output(ListWorldExportJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
