import { initTRPC, TRPCError } from '@trpc/server'
import { CommPrefsInputSchema } from '../components'

const t = initTRPC.create()

export const setupCommPrefsRouter = t.router({
  postSetupCommPrefs: t.procedure.input(CommPrefsInputSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
