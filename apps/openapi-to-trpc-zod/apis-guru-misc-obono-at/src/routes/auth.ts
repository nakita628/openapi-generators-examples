import { initTRPC, TRPCError } from '@trpc/server'
import { AuthResultSchema } from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  getAuth: t.procedure.output(AuthResultSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
