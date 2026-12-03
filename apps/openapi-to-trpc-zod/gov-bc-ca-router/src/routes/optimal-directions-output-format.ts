import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const optimalDirectionsOutputFormatRouter = t.router({
  getOptimalDirectionsOutputFormat: t.procedure
    .input(
      z.object({
        outputFormat: z.enum(['json', 'kml', 'html']).default('json'),
        points: z.string(),
        outputSRS: z
          .union([
            z.literal(4326),
            z.literal(4269),
            z.literal(3005),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ])
          .default(4326)
          .exactOptional(),
        criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
        distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
        roundTrip: z.boolean().default(false).exactOptional(),
        departure: z.iso.datetime({ offset: true }).exactOptional(),
        correctSide: z.boolean().default(false).exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOptimalDirectionsOutputFormat: t.procedure
    .input(
      z.object({
        outputFormat: z.enum(['json', 'kml', 'html']).default('json'),
        points: z.string(),
        outputSRS: z
          .union([
            z.literal(4326),
            z.literal(4269),
            z.literal(3005),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ])
          .default(4326)
          .exactOptional(),
        criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
        distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
        roundTrip: z.boolean().default(false).exactOptional(),
        departure: z.iso.datetime({ offset: true }).exactOptional(),
        correctSide: z.boolean().default(false).exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
