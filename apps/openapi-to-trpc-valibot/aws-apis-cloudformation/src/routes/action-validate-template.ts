import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionValidateTemplateRouter = t.router({
  getActionValidateTemplate: t.procedure
    .input(
      v.object({
        TemplateBody: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        TemplateURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        Action: v.literal('ValidateTemplate'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionValidateTemplate: t.procedure
    .input(v.object({ Action: v.literal('ValidateTemplate'), Version: v.literal('2010-05-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
