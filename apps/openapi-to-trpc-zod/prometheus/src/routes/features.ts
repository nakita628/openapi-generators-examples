import { initTRPC, TRPCError } from '@trpc/server'
import { FeaturesOutputBodySchema } from '../components'

const t = initTRPC.create()

export const featuresRouter = t.router({
  getFeatures: t.procedure.output(FeaturesOutputBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
