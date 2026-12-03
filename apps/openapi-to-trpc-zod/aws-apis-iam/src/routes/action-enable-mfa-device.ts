import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionEnableMFADeviceRouter = t.router({
  getActionEnableMFADevice: t.procedure
    .input(
      z.object({
        UserName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        SerialNumber: z
          .string()
          .regex(/[\w+=\/:,.@-]+/)
          .min(9)
          .max(256),
        AuthenticationCode1: z.string().regex(/[\d]+/).length(6),
        AuthenticationCode2: z.string().regex(/[\d]+/).length(6),
        Action: z.literal('EnableMFADevice'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableMFADevice: t.procedure
    .input(z.object({ Action: z.literal('EnableMFADevice'), Version: z.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
