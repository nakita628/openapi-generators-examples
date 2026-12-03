import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BatchGetTracesResultSchema, TraceIdSchema } from '../components'

const t = initTRPC.create()

export const TracesRouter = t.router({
  postTraces: t.procedure
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        TraceIds: v.pipe(
          v.array(TraceIdSchema),
          v.description('Specify the trace IDs of requests for which to retrieve segments.'),
        ),
      }),
    )
    .output(BatchGetTracesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
