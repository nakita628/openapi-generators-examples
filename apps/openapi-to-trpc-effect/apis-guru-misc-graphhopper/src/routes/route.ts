import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  InfoResponseSchema,
  RouteRequestSchema,
  RouteResponseSchema,
  VehicleProfileIdSchema,
} from '../components'

const t = initTRPC.create()

export const routeRouter = t.router({
  getRoute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          point: Schema.Array(Schema.String),
          point_hint: Schema.optionalKey(Schema.Array(Schema.String)),
          snap_prevention: Schema.optionalKey(Schema.Array(Schema.String)),
          vehicle: Schema.optionalKey(VehicleProfileIdSchema),
          curbside: Schema.optionalKey(Schema.Array(Schema.Literals(['any', 'right', 'left']))),
          turn_costs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          locale: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
          elevation: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          details: Schema.optionalKey(Schema.Array(Schema.String)),
          optimize: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('false'))),
          instructions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          calc_points: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          debug: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          points_encoded: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          'ch.disable': Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          weighting: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('fastest'))),
          heading: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          heading_penalty: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(120)),
          ),
          pass_through: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          block_area: Schema.optionalKey(Schema.String),
          avoid: Schema.optionalKey(Schema.String),
          algorithm: Schema.optionalKey(Schema.Literals(['round_trip', 'alternative_route'])),
          'round_trip.distance': Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10000)),
          ),
          'round_trip.seed': Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          'alternative_route.max_paths': Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(2)),
          ),
          'alternative_route.max_weight_factor': Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(1.4)),
          ),
          'alternative_route.max_share_factor': Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(0.6)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RouteResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoute: t.procedure
    .input(Schema.toStandardSchemaV1(RouteRequestSchema))
    .output(Schema.toStandardSchemaV1(RouteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRouteInfo: t.procedure.output(Schema.toStandardSchemaV1(InfoResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
