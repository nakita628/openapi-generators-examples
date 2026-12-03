import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { DetailedHealthResponseSchema, HealthStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealthStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HealthStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthDetailed: t.procedure
    .output(Schema.toStandardSchemaV1(DetailedHealthResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
