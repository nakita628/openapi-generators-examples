import { initTRPC, TRPCError } from '@trpc/server'
import { RuntimeTogglableFeaturesSchema } from '../components'

const t = initTRPC.create()

export const experimentalFeaturesRouter = t.router({
  getExperimentalFeatures: t.procedure.output(RuntimeTogglableFeaturesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExperimentalFeatures: t.procedure.output(RuntimeTogglableFeaturesSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
