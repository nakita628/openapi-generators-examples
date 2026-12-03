import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TargetGroupAttributeSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyTargetGroupAttributesRouter = t.router({
  getActionModifyTargetGroupAttributes: t.procedure
    .input(
      v.object({
        TargetGroupArn: v.string(),
        Attributes: v.array(TargetGroupAttributeSchema),
        Action: v.literal('ModifyTargetGroupAttributes'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyTargetGroupAttributes: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyTargetGroupAttributes'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
