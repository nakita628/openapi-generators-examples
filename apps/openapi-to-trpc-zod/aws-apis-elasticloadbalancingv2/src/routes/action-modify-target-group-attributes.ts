import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TargetGroupAttributeSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyTargetGroupAttributesRouter = t.router({
  getActionModifyTargetGroupAttributes: t.procedure
    .input(
      z.object({
        TargetGroupArn: z.string(),
        Attributes: z.array(TargetGroupAttributeSchema),
        Action: z.literal('ModifyTargetGroupAttributes'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyTargetGroupAttributes: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyTargetGroupAttributes'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
