import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const intersectionsRouter = t.router({
  getIntersectionsNearOutputFormat: t.procedure
    .input(
      v.object({
        outputFormat: v.optional(
          v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
          'json',
        ),
        point: v.string(),
        maxDistance: v.optional(v.pipe(v.number(), v.integer())),
        outputSRS: v.optional(
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
          4326,
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer()), 1),
        minDegree: v.optional(v.pipe(v.number(), v.integer()), 2),
        maxDegree: v.optional(v.pipe(v.number(), v.integer()), 100),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntersectionsNearestOutputFormat: t.procedure
    .input(
      v.object({
        outputFormat: v.optional(
          v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
          'json',
        ),
        point: v.string(),
        maxDistance: v.optional(v.pipe(v.number(), v.integer())),
        outputSRS: v.optional(
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
          4326,
        ),
        minDegree: v.optional(v.pipe(v.number(), v.integer()), 2),
        maxDegree: v.optional(v.pipe(v.number(), v.integer()), 100),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntersectionsWithinOutputFormat: t.procedure
    .input(
      v.object({
        outputFormat: v.optional(
          v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
          'json',
        ),
        bbox: v.string(),
        outputSRS: v.optional(
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
          4326,
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer()), 200),
        minDegree: v.optional(v.pipe(v.number(), v.integer()), 2),
        maxDegree: v.optional(v.pipe(v.number(), v.integer()), 100),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntersectionsIntersectionIDOutputFormat: t.procedure
    .input(
      v.object({
        intersectionID: v.string(),
        outputFormat: v.optional(
          v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
          'json',
        ),
        outputSRS: v.optional(
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
          4326,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
