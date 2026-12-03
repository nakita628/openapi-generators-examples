import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BatchGetTracesResultSchema, TraceIdSchema } from '../components'

const t = initTRPC.create()

export const TracesRouter = t.router({
  postTraces: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        TraceIds: z
          .array(TraceIdSchema)
          .meta({
            description: 'Specify the trace IDs of requests for which to retrieve segments.',
          }),
      }),
    )
    .output(BatchGetTracesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
