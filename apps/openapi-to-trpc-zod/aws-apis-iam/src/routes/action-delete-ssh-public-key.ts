import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteSSHPublicKeyRouter = t.router({
  getActionDeleteSSHPublicKey: t.procedure
    .input(
      z.object({
        UserName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(64),
        SSHPublicKeyId: z.string().regex(/[\w]+/).min(20).max(128),
        Action: z.literal('DeleteSSHPublicKey'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSSHPublicKey: t.procedure
    .input(z.object({ Action: z.literal('DeleteSSHPublicKey'), Version: z.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
