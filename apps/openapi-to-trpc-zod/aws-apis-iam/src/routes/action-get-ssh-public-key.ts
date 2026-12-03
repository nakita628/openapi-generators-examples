import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetSSHPublicKeyRouter = t.router({
  getActionGetSSHPublicKey: t.procedure
    .input(
      z.object({
        UserName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(64),
        SSHPublicKeyId: z.string().regex(/[\w]+/).min(20).max(128),
        Encoding: z.enum(['SSH', 'PEM']),
        Action: z.literal('GetSSHPublicKey'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetSSHPublicKey: t.procedure
    .input(z.object({ Action: z.literal('GetSSHPublicKey'), Version: z.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
