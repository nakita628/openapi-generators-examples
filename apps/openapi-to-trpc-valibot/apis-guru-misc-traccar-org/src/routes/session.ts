import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const sessionRouter = t.router({
  getSession: t.procedure
    .input(v.partial(v.object({ token: v.string() })))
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
