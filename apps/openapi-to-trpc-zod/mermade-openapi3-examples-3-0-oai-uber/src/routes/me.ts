import { initTRPC, TRPCError } from '@trpc/server'
import { ProfileSchema } from '../components'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure.output(ProfileSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
