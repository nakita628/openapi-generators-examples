import { initTRPC, TRPCError } from '@trpc/server'
import { AccountCredentialsSchema } from '../components'

const t = initTRPC.create()

export const loginRouter = t.router({
  postLogin: t.procedure.input(AccountCredentialsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
