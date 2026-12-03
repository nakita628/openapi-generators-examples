import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EventSummarySchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiEvents: t.procedure
    .input(v.object({ namespace: v.string(), healthcheck: v.string() }))
    .output(v.array(EventSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogs: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        healthcheck: v.string(),
        pod: v.string(),
        format: v.literal('text'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogsStream: t.procedure
    .input(v.object({ namespace: v.string(), healthcheck: v.string(), pod: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRun: t.procedure
    .input(v.object({ namespace: v.string(), healthcheck: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
