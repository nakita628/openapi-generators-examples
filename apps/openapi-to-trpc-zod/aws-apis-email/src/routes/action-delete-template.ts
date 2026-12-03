import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteTemplateRouter = t.router({
  getActionDeleteTemplate: t.procedure
    .input(
      z.object({
        TemplateName: z.string(),
        Action: z.literal('DeleteTemplate'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTemplate: t.procedure
    .input(z.object({ Action: z.literal('DeleteTemplate'), Version: z.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
