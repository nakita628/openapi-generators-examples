import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCreateServiceSpecificCredentialRouter = t.router({
  getActionCreateServiceSpecificCredential: t.procedure
    .input(
      z.object({
        UserName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(64),
        ServiceName: z.string(),
        Action: z.literal('CreateServiceSpecificCredential'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateServiceSpecificCredential: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateServiceSpecificCredential'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
