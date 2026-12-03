import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FeaturesOutputBodySchema } from '../components'

const t = initTRPC.create()

export const featuresRouter = t.router({
  getFeatures: t.procedure.output(Schema.toStandardSchemaV1(FeaturesOutputBodySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
