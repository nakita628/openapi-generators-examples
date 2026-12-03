import { initTRPC, TRPCError } from '@trpc/server'
import { GetLanguagesResponseSchema } from '../components'

const t = initTRPC.create()

export const languagesRouter = t.router({
  getLanguages: t.procedure.output(GetLanguagesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
