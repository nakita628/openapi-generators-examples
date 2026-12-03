import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { EndpointGetAppsIDSchema, EndpointGetAppsSchema } from '../components'

const t = initTRPC.create()

export const appsRouter = t.router({
  getApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointGetAppsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.Array(
            Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ).check(Schema.isMaxLength(100)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointGetAppsIDSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
