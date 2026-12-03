import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EventSummarySchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiEvents: t.procedure
    .input(z.object({ namespace: z.string(), healthcheck: z.string() }))
    .output(z.array(EventSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogs: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        healthcheck: z.string(),
        pod: z.string(),
        format: z.literal('text'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogsStream: t.procedure
    .input(z.object({ namespace: z.string(), healthcheck: z.string(), pod: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRun: t.procedure
    .input(z.object({ namespace: z.string(), healthcheck: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
