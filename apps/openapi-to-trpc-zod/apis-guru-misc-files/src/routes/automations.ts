import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AutomationEntitySchema } from '../components'

const t = initTRPC.create()

export const automationsRouter = t.router({
  getAutomations: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        sort_by: z.object({}).exactOptional(),
        filter: z.object({}).exactOptional(),
        filter_gt: z.object({}).exactOptional(),
        filter_gteq: z.object({}).exactOptional(),
        filter_like: z.object({}).exactOptional(),
        filter_lt: z.object({}).exactOptional(),
        filter_lteq: z.object({}).exactOptional(),
        with_deleted: z.boolean().exactOptional(),
        automation: z.string().exactOptional(),
      }),
    )
    .output(z.array(AutomationEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomations: t.procedure.output(AutomationEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAutomationsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(AutomationEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAutomationsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(AutomationEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
