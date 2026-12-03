import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        point: z.array(z.string()),
        point_hint: z.array(z.string()).exactOptional(),
        snap_prevention: z.array(z.string()).exactOptional(),
        vehicle: VehicleProfileIdSchema.exactOptional(),
        curbside: z.array(z.enum(['any', 'right', 'left'])).exactOptional(),
        turn_costs: z.boolean().default(false).exactOptional(),
        locale: z.string().default('en').exactOptional(),
        elevation: z.boolean().default(false).exactOptional(),
        details: z.array(z.string()).exactOptional(),
        optimize: z.string().default('false').exactOptional(),
        instructions: z.boolean().default(true).exactOptional(),
        calc_points: z.boolean().default(true).exactOptional(),
        debug: z.boolean().default(false).exactOptional(),
        points_encoded: z.boolean().default(true).exactOptional(),
        'ch.disable': z.boolean().default(false).exactOptional(),
        weighting: z.string().default('fastest').exactOptional(),
        heading: z.array(z.int32()).exactOptional(),
        heading_penalty: z.int32().default(120).exactOptional(),
        pass_through: z.boolean().default(false).exactOptional(),
        block_area: z.string().exactOptional(),
        avoid: z.string().exactOptional(),
        algorithm: z.enum(['round_trip', 'alternative_route']).exactOptional(),
        'round_trip.distance': z.int32().default(10000).exactOptional(),
        'round_trip.seed': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        'alternative_route.max_paths': z.int32().default(2).exactOptional(),
        'alternative_route.max_weight_factor': z.number().default(1.4).exactOptional(),
        'alternative_route.max_share_factor': z.number().default(0.6).exactOptional(),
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
