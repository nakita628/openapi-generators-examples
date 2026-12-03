import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { HealthControllerCheck200ResponseSchema } from '../components'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealth: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHealthReady: t.procedure
    .output(Schema.toStandardSchemaV1(HealthControllerCheck200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
