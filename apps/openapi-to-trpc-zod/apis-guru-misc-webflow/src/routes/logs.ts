import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EmptySchema, LogSchema, LogsSchema } from '../components'

const t = initTRPC.create()

export const logsRouter = t.router({
  getLogs: t.procedure
    .input(
      z.object({
        workflowId: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        order: z.string().exactOptional(),
        transitionExecutionId: z.string().exactOptional(),
        transitionId: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
        workflowExecutionId: z.string().exactOptional(),
      }),
    )
    .output(LogsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsLogs: t.procedure
    .input(EmptySchema)
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsLogId: t.procedure
    .input(z.object({ logId: z.string() }))
    .output(LogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsLogsLogId: t.procedure
    .input(z.object({ logId: z.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
