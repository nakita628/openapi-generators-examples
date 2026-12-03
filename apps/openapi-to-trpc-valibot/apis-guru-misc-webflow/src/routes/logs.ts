import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EmptySchema, LogSchema, LogsSchema } from '../components'

const t = initTRPC.create()

export const logsRouter = t.router({
  getLogs: t.procedure
    .input(
      v.partial(
        v.object({
          workflowId: v.string(),
          nextToken: v.string(),
          order: v.string(),
          transitionExecutionId: v.string(),
          transitionId: v.string(),
          maxResults: v.string(),
          workflowExecutionId: v.string(),
        }),
      ),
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
    .input(v.object({ logId: v.string() }))
    .output(LogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsLogsLogId: t.procedure
    .input(v.object({ logId: v.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
