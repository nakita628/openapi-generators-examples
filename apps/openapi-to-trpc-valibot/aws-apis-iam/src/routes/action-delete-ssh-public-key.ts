import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteSSHPublicKeyRouter = t.router({
  getActionDeleteSSHPublicKey: t.procedure
    .input(
      v.object({
        UserName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        SSHPublicKeyId: v.pipe(
          v.string(),
          v.regex(/[\w]+/),
          v.minCodePoints(20),
          v.maxCodePoints(128),
        ),
        Action: v.literal('DeleteSSHPublicKey'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSSHPublicKey: t.procedure
    .input(v.object({ Action: v.literal('DeleteSSHPublicKey'), Version: v.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
