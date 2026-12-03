import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionTestRenderTemplateRouter = t.router({
  getActionTestRenderTemplate: t.procedure
    .input(
      v.object({
        TemplateName: v.string(),
        TemplateData: v.pipe(v.string(), v.maxCodePoints(262144)),
        Action: v.literal('TestRenderTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTestRenderTemplate: t.procedure
    .input(v.object({ Action: v.literal('TestRenderTemplate'), Version: v.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
