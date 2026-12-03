import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, ListWorldExportJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const listWorldExportJobsRouter = t.router({
  postListWorldExportJobs: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .array(FilterSchema)
          .length(1)
          .meta({
            description:
              'Optional filters to limit results. You can use <code>generationJobId</code> and <code>templateId</code>.',
          })
          .exactOptional(),
      }),
    )
    .output(ListWorldExportJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
