import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUserList: t.procedure
    .input(z.object({ limit: z.int().min(0).max(500).exactOptional() }))
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
