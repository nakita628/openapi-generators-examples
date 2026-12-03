import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { HealthCheckResponseSchema } from '../components'

const t = initTRPC.create()

export const helloRouter = t.router({
  getHello: t.procedure.output(Schema.toStandardSchemaV1(HealthCheckResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
