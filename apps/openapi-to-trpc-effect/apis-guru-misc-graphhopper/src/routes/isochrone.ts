import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { IsochroneResponseSchema, VehicleProfileIdSchema } from '../components'

const t = initTRPC.create()

export const isochroneRouter = t.router({
  getIsochrone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          point: Schema.String,
          time_limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(600)),
          ),
          distance_limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          vehicle: Schema.optionalKey(VehicleProfileIdSchema),
          buckets: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          reverse_flow: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          weighting: Schema.Literals(['fastest', 'shortest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('fastest')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IsochroneResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
