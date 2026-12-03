import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const usersIdentityRouter = t.router({
  getUsersIdentity: t.procedure
    .input(z.object({ token: z.string().exactOptional() }))
    .output(
      z.any().meta({ description: 'Schema for successful response from users.identity method' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
