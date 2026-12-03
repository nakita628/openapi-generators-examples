import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteTemplateRouter = t.router({
  getActionDeleteTemplate: t.procedure
    .input(
      v.object({
        TemplateName: v.string(),
        Action: v.literal('DeleteTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTemplate: t.procedure
    .input(v.object({ Action: v.literal('DeleteTemplate'), Version: v.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
