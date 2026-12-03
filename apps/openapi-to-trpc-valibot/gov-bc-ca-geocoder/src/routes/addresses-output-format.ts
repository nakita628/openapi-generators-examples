import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const addressesOutputFormatRouter = t.router({
  getAddressesOutputFormat: t.procedure
    .input(
      v.object({
        outputFormat: v.optional(
          v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
          'json',
        ),
        addressString: v.optional(v.string()),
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
        maxResults: v.optional(v.pipe(v.number(), v.integer()), 1),
        interpolation: v.optional(v.picklist(['adaptive', 'linear', 'none']), 'adaptive'),
        echo: v.optional(v.boolean(), true),
        brief: v.optional(v.boolean(), false),
        autoComplete: v.optional(v.boolean(), false),
        setBack: v.optional(v.pipe(v.number(), v.integer()), 0),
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
        minScore: v.optional(v.pipe(v.number(), v.integer()), 1),
        matchPrecision: v.optional(v.string()),
        matchPrecisionNot: v.optional(v.string()),
        siteName: v.optional(v.string()),
        unitDesignator: v.optional(
          v.picklist([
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
          ]),
        ),
        unitNumber: v.optional(v.string()),
        unitNumberSuffix: v.optional(v.string()),
        civicNumber: v.optional(v.string()),
        civicNumberSuffix: v.optional(v.string()),
        streetName: v.optional(v.string()),
        streetType: v.optional(v.string()),
        streetDirection: v.optional(
          v.picklist(['N', 'S', 'E', 'W', 'O', 'NE', 'NO', 'NW', 'SE', 'SO', 'SW']),
        ),
        streetQualifier: v.optional(v.string()),
        localityName: v.optional(v.string()),
        provinceCode: v.optional(v.string(), 'BC'),
        localities: v.optional(v.string()),
        notLocalities: v.optional(v.string()),
        bbox: v.optional(v.string()),
        centre: v.optional(v.string()),
        maxDistance: v.optional(v.number()),
        extrapolate: v.optional(v.boolean()),
        parcelPoint: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
