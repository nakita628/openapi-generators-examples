import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const sitesRouter = t.router({
  getSitesNearOutputFormat: t.procedure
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
        locationDescriptor: v.optional(
          v.picklist([
            'any',
            'accessPoint',
            'frontDoorPoint',
            'parcelPoint',
            'rooftopPoint',
            'routingPoint',
          ]),
          'any',
        ),
        setBack: v.optional(v.pipe(v.number(), v.integer()), 0),
        brief: v.optional(v.boolean(), false),
        excludeUnits: v.optional(v.boolean(), false),
        onlyCivic: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesNearestOutputFormat: t.procedure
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
        locationDescriptor: v.optional(
          v.picklist([
            'any',
            'accessPoint',
            'frontDoorPoint',
            'parcelPoint',
            'rooftopPoint',
            'routingPoint',
          ]),
          'any',
        ),
        setBack: v.optional(v.pipe(v.number(), v.integer()), 0),
        brief: v.optional(v.boolean(), false),
        excludeUnits: v.optional(v.boolean(), false),
        onlyCivic: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesWithinOutputFormat: t.procedure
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
        maxResults: v.optional(v.pipe(v.number(), v.integer()), 1),
        locationDescriptor: v.optional(
          v.picklist([
            'any',
            'accessPoint',
            'frontDoorPoint',
            'parcelPoint',
            'rooftopPoint',
            'routingPoint',
          ]),
          'any',
        ),
        setBack: v.optional(v.pipe(v.number(), v.integer()), 0),
        brief: v.optional(v.boolean(), false),
        excludeUnits: v.optional(v.boolean(), false),
        onlyCivic: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIDOutputFormat: t.procedure
    .input(
      v.object({
        siteID: v.string(),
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
        locationDescriptor: v.optional(
          v.picklist([
            'any',
            'accessPoint',
            'frontDoorPoint',
            'parcelPoint',
            'rooftopPoint',
            'routingPoint',
          ]),
          'any',
        ),
        brief: v.optional(v.boolean(), false),
        setBack: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIDSubsitesOutputFormat: t.procedure
    .input(
      v.object({
        siteID: v.string(),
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
        locationDescriptor: v.optional(
          v.picklist([
            'any',
            'accessPoint',
            'frontDoorPoint',
            'parcelPoint',
            'rooftopPoint',
            'routingPoint',
          ]),
          'any',
        ),
        brief: v.optional(v.boolean(), false),
        setBack: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
