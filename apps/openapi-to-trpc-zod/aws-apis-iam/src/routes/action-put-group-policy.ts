import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionPutGroupPolicyRouter = t.router({
  getActionPutGroupPolicy: t.procedure
    .input(
      z.object({
        GroupName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        PolicyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        PolicyDocument: z
          .string()
          .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
          .min(1)
          .max(131072),
        Action: z.literal('PutGroupPolicy'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutGroupPolicy: t.procedure
    .input(z.object({ Action: z.literal('PutGroupPolicy'), Version: z.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
