import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteServiceSpecificCredentialRouter = t.router({
  getActionDeleteServiceSpecificCredential: t.procedure
    .input(
      z.object({
        UserName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(64)
          .exactOptional(),
        ServiceSpecificCredentialId: z.string().regex(/[\w]+/).min(20).max(128),
        Action: z.literal('DeleteServiceSpecificCredential'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteServiceSpecificCredential: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteServiceSpecificCredential'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
