import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AppPostLoginBodySchema } from '../components'

const t = initTRPC.create()

export const loginRouter = t.router({
  postLogin: t.procedure
    .input(AppPostLoginBodySchema)
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
