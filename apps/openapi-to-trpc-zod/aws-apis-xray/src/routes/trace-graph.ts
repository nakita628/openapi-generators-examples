import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetTraceGraphResultSchema, TraceIdSchema } from '../components'

const t = initTRPC.create()

export const TraceGraphRouter = t.router({
  postTraceGraph: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        TraceIds: z
          .array(TraceIdSchema)
          .meta({ description: 'Trace IDs of requests for which to generate a service graph.' }),
      }),
    )
    .output(GetTraceGraphResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
