import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const distanceRouter = t.router({
  getDistanceBetweenPairsOutputFormat: t.procedure
    .input(
      z.object({
        outputFormat: z.enum(['json', 'html']).default('json'),
        fromPoints: z.string(),
        toPoints: z.string(),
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
        departure: z.iso.datetime({ offset: true }).exactOptional(),
        correctSide: z.boolean().default(false).exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
        maxPairs: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDistanceBetweenPairsOutputFormat: t.procedure
    .input(
      z.object({
        outputFormat: z.enum(['json', 'html']).default('json'),
        fromPoints: z.string(),
        toPoints: z.string(),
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
        departure: z.iso.datetime({ offset: true }).exactOptional(),
        correctSide: z.boolean().default(false).exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
        maxPairs: z.int().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
