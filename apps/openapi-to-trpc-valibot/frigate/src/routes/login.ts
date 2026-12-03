import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AppPostLoginBodySchema } from '../components'

const t = initTRPC.create()

export const loginRouter = t.router({
  postLogin: t.procedure
    .input(AppPostLoginBodySchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
