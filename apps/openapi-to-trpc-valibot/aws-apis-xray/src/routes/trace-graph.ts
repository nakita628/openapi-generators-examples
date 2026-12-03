import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetTraceGraphResultSchema, TraceIdSchema } from '../components'

const t = initTRPC.create()

export const TraceGraphRouter = t.router({
  postTraceGraph: t.procedure
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        TraceIds: v.pipe(
          v.array(TraceIdSchema),
          v.description('Trace IDs of requests for which to generate a service graph.'),
        ),
      }),
    )
    .output(GetTraceGraphResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
