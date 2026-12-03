import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionUpdateAccessKeyRouter = t.router({
  getActionUpdateAccessKey: t.procedure
    .input(
      z.object({
        UserName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        AccessKeyId: z.string().regex(/[\w]+/).min(16).max(128),
        Status: z.enum(['Active', 'Inactive']),
        Action: z.literal('UpdateAccessKey'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateAccessKey: t.procedure
    .input(z.object({ Action: z.literal('UpdateAccessKey'), Version: z.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
