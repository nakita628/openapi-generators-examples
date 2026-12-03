import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        point: v.array(v.string()),
        point_hint: v.optional(v.array(v.string())),
        snap_prevention: v.optional(v.array(v.string())),
        vehicle: v.optional(VehicleProfileIdSchema),
        curbside: v.optional(v.array(v.picklist(['any', 'right', 'left']))),
        turn_costs: v.optional(v.boolean(), false),
        locale: v.optional(v.string(), 'en'),
        elevation: v.optional(v.boolean(), false),
        details: v.optional(v.array(v.string())),
        optimize: v.optional(v.string(), 'false'),
        instructions: v.optional(v.boolean(), true),
        calc_points: v.optional(v.boolean(), true),
        debug: v.optional(v.boolean(), false),
        points_encoded: v.optional(v.boolean(), true),
        'ch.disable': v.optional(v.boolean(), false),
        weighting: v.optional(v.string(), 'fastest'),
        heading: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        heading_penalty: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          120,
        ),
        pass_through: v.optional(v.boolean(), false),
        block_area: v.optional(v.string()),
        avoid: v.optional(v.string()),
        algorithm: v.optional(v.picklist(['round_trip', 'alternative_route'])),
        'round_trip.distance': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10000,
        ),
        'round_trip.seed': v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        'alternative_route.max_paths': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          2,
        ),
        'alternative_route.max_weight_factor': v.optional(v.number(), 1.4),
        'alternative_route.max_share_factor': v.optional(v.number(), 0.6),
      }),
    )
    .output(RouteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoute: t.procedure
    .input(RouteRequestSchema)
    .output(RouteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRouteInfo: t.procedure.output(InfoResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
