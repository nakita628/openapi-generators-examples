import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const sessionRouter = t.router({
  getSession: t.procedure
    .input(z.object({ token: z.string().exactOptional() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSession: t.procedure.output(UserSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSession: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
