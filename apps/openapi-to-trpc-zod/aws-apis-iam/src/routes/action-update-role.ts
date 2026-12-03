import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionUpdateRoleRouter = t.router({
  getActionUpdateRole: t.procedure
    .input(
      z.object({
        RoleName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(64),
        Description: z
          .string()
          .regex(/[\u0009\u000A\u000D\u0020-\u007E\u00A1-\u00FF]*/)
          .max(1000)
          .exactOptional(),
        MaxSessionDuration: z.int().min(3600).max(43200).exactOptional(),
        Action: z.literal('UpdateRole'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateRole: t.procedure
    .input(z.object({ Action: z.literal('UpdateRole'), Version: z.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
