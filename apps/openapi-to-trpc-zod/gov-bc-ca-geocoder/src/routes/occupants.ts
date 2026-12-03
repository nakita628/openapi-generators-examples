import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const occupantsRouter = t.router({
  getOccupantsAddressesOutputFormat: t.procedure
    .input(
      z.object({
        outputFormat: z
          .enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'])
          .default('json'),
        addressString: z.string().exactOptional(),
        tags: z.string().exactOptional(),
        locationDescriptor: z
          .enum([
            'any',
            'accessPoint',
            'frontDoorPoint',
            'parcelPoint',
            'rooftopPoint',
            'routingPoint',
          ])
          .default('any')
          .exactOptional(),
        maxResults: z.int().default(1).exactOptional(),
        interpolation: z.enum(['adaptive', 'linear', 'none']).default('adaptive').exactOptional(),
        echo: z.boolean().default(false).exactOptional(),
        brief: z.boolean().default(false).exactOptional(),
        autoComplete: z.boolean().default(false).exactOptional(),
        setBack: z.int().default(0).exactOptional(),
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
        minScore: z.int().default(1).exactOptional(),
        matchPrecision: z.string().default('OCCUPANT').exactOptional(),
        matchPrecisionNot: z.string().exactOptional(),
        siteName: z.string().exactOptional(),
        unitDesignator: z
          .enum([
            'APT',
            'BLDG',
            'BSMT',
            'FLR',
            'LOBBY',
            'LWR',
            'PAD',
            'PH',
            'REAR',
            'RM',
            'SIDE',
            'SITE',
            'SUITE',
            'TH',
            'UNIT',
            'UPPR',
          ])
          .exactOptional(),
        unitNumber: z.string().exactOptional(),
        unitNumberSuffix: z.string().exactOptional(),
        civicNumber: z.string().exactOptional(),
        civicNumberSuffix: z.string().exactOptional(),
        streetName: z.string().exactOptional(),
        streetType: z.string().exactOptional(),
        streetDirection: z
          .enum(['N', 'S', 'E', 'W', 'O', 'NE', 'NO', 'NW', 'SE', 'SO', 'SW'])
          .exactOptional(),
        streetQualifier: z.string().exactOptional(),
        localityName: z.string().exactOptional(),
        provinceCode: z.string().default('BC').exactOptional(),
        localities: z.string().exactOptional(),
        notLocalities: z.string().exactOptional(),
        bbox: z.string().exactOptional(),
        centre: z.string().exactOptional(),
        maxDistance: z.number().exactOptional(),
        extrapolate: z.boolean().exactOptional(),
        parcelPoint: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOccupantsNearOutputFormat: t.procedure
    .input(
      z.object({
        outputFormat: z
          .enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'])
          .default('json'),
        point: z.string(),
        tags: z.string().exactOptional(),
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
        maxResults: z.int().default(1).exactOptional(),
        locationDescriptor: z
          .enum([
            'any',
            'accessPoint',
            'frontDoorPoint',
            'parcelPoint',
            'rooftopPoint',
            'routingPoint',
          ])
          .default('any')
          .exactOptional(),
        brief: z.boolean().default(false).exactOptional(),
        setBack: z.int().default(0).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOccupantsNearestOutputFormat: t.procedure
    .input(
      z.object({
        outputFormat: z
          .enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'])
          .default('json'),
        point: z.string(),
        maxDistance: z.int().exactOptional(),
        tags: z.string().exactOptional(),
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
        locationDescriptor: z
          .enum([
            'any',
            'accessPoint',
            'frontDoorPoint',
            'parcelPoint',
            'rooftopPoint',
            'routingPoint',
          ])
          .default('any')
          .exactOptional(),
        brief: z.boolean().default(false).exactOptional(),
        setBack: z.int().default(0).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOccupantsWithinOutputFormat: t.procedure
    .input(
      z.object({
        outputFormat: z
          .enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'])
          .default('json'),
        bbox: z.string(),
        tags: z.string().exactOptional(),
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
        locationDescriptor: z
          .enum([
            'any',
            'accessPoint',
            'frontDoorPoint',
            'parcelPoint',
            'rooftopPoint',
            'routingPoint',
          ])
          .default('any')
          .exactOptional(),
        brief: z.boolean().default(false).exactOptional(),
        setBack: z.int().default(0).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOccupantsOccupantIDOutputFormat: t.procedure
    .input(
      z.object({
        occupantID: z.string(),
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
        locationDescriptor: z
          .enum([
            'any',
            'accessPoint',
            'frontDoorPoint',
            'parcelPoint',
            'rooftopPoint',
            'routingPoint',
          ])
          .default('any')
          .exactOptional(),
        brief: z.boolean().default(false).exactOptional(),
        setBack: z.int().default(0).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
