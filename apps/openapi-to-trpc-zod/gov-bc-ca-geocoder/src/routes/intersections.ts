import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const intersectionsRouter = t.router({
  getIntersectionsNearOutputFormat: t.procedure
    .input(
      z.object({
        outputFormat: z
          .enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'])
          .default('json'),
        point: z.string(),
        maxDistance: z.int().exactOptional(),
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
          .default(4326),
        maxResults: z.int().default(1).exactOptional(),
        minDegree: z.int().default(2).exactOptional(),
        maxDegree: z.int().default(100).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntersectionsNearestOutputFormat: t.procedure
    .input(
      z.object({
        outputFormat: z
          .enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'])
          .default('json'),
        point: z.string(),
        maxDistance: z.int().exactOptional(),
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
        minDegree: z.int().default(2).exactOptional(),
        maxDegree: z.int().default(100).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntersectionsWithinOutputFormat: t.procedure
    .input(
      z.object({
        outputFormat: z
          .enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'])
          .default('json'),
        bbox: z.string(),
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
        maxResults: z.int().default(200).exactOptional(),
        minDegree: z.int().default(2).exactOptional(),
        maxDegree: z.int().default(100).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntersectionsIntersectionIDOutputFormat: t.procedure
    .input(
      z.object({
        intersectionID: z.string(),
        outputFormat: z
          .enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'])
          .default('json'),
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
