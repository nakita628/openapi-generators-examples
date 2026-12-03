import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AutomationRunEntitySchema } from '../components'

const t = initTRPC.create()

export const automationRunsRouter = t.router({
  getAutomationRuns: t.procedure
    .input(
      z.object({
        user_id: z.int32().exactOptional(),
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        sort_by: z.object({}).exactOptional(),
        filter: z.object({}).exactOptional(),
        filter_gt: z.object({}).exactOptional(),
        filter_gteq: z.object({}).exactOptional(),
        filter_like: z.object({}).exactOptional(),
        filter_lt: z.object({}).exactOptional(),
        filter_lteq: z.object({}).exactOptional(),
        automation_id: z.int32(),
      }),
    )
    .output(z.array(AutomationRunEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationRunsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(AutomationRunEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
