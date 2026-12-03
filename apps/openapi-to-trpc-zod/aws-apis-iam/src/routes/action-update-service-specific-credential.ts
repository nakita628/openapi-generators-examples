import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionUpdateServiceSpecificCredentialRouter = t.router({
  getActionUpdateServiceSpecificCredential: t.procedure
    .input(
      z.object({
        UserName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(64)
          .exactOptional(),
        ServiceSpecificCredentialId: z.string().regex(/[\w]+/).min(20).max(128),
        Status: z.enum(['Active', 'Inactive']),
        Action: z.literal('UpdateServiceSpecificCredential'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateServiceSpecificCredential: t.procedure
    .input(
      z.object({
        Action: z.literal('UpdateServiceSpecificCredential'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
