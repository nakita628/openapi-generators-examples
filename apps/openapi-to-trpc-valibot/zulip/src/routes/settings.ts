import { initTRPC, TRPCError } from '@trpc/server'
import { IgnoredParametersSuccessSchema } from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  patchSettings: t.procedure.output(IgnoredParametersSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
