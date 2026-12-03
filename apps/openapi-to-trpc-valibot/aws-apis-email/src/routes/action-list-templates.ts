import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionListTemplatesRouter = t.router({
  getActionListTemplates: t.procedure
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        MaxItems: v.optional(v.pipe(v.number(), v.integer())),
        Action: v.literal('ListTemplates'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListTemplates: t.procedure
    .input(v.object({ Action: v.literal('ListTemplates'), Version: v.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
