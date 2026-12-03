import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionTestRenderTemplateRouter = t.router({
  getActionTestRenderTemplate: t.procedure
    .input(
      z.object({
        TemplateName: z.string(),
        TemplateData: z.string().max(262144),
        Action: z.literal('TestRenderTemplate'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTestRenderTemplate: t.procedure
    .input(z.object({ Action: z.literal('TestRenderTemplate'), Version: z.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
