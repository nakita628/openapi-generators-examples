import { initTRPC, TRPCError } from '@trpc/server'
import { SetEqualizerValuesRequestSchema } from '../components'

const t = initTRPC.create()

export const userEqRouter = t.router({
  postUserEqSetEqualizer: t.procedure.input(SetEqualizerValuesRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
