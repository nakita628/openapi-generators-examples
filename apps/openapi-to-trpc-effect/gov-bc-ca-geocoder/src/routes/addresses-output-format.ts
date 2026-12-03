import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const addressesOutputFormatRouter = t.router({
  getAddressesOutputFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals([
            'json',
            'geojson',
            'xhtml',
            'kml',
            'gml',
            'csv',
            'shpz',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('json'))),
          addressString: Schema.optionalKey(Schema.String),
          locationDescriptor: Schema.Literals([
            'any',
            'accessPoint',
            'frontDoorPoint',
            'parcelPoint',
            'rooftopPoint',
            'routingPoint',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('any'))),
          maxResults: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          interpolation: Schema.Literals(['adaptive', 'linear', 'none']).pipe(
            Schema.withDecodingDefault(Effect.succeed('adaptive')),
          ),
          echo: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          brief: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          autoComplete: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          setBack: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          outputSRS: Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]).pipe(
            Schema.withDecodingDefault(Effect.succeed(4326)),
          ),
          minScore: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          matchPrecision: Schema.optionalKey(Schema.String),
          matchPrecisionNot: Schema.optionalKey(Schema.String),
          siteName: Schema.optionalKey(Schema.String),
          unitDesignator: Schema.optionalKey(
            Schema.Literals([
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
          unitNumber: Schema.optionalKey(Schema.String),
          unitNumberSuffix: Schema.optionalKey(Schema.String),
          civicNumber: Schema.optionalKey(Schema.String),
          civicNumberSuffix: Schema.optionalKey(Schema.String),
          streetName: Schema.optionalKey(Schema.String),
          streetType: Schema.optionalKey(Schema.String),
          streetDirection: Schema.optionalKey(
            Schema.Literals(['N', 'S', 'E', 'W', 'O', 'NE', 'NO', 'NW', 'SE', 'SO', 'SW']),
          ),
          streetQualifier: Schema.optionalKey(Schema.String),
          localityName: Schema.optionalKey(Schema.String),
          provinceCode: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('BC'))),
          localities: Schema.optionalKey(Schema.String),
          notLocalities: Schema.optionalKey(Schema.String),
          bbox: Schema.optionalKey(Schema.String),
          centre: Schema.optionalKey(Schema.String),
          maxDistance: Schema.optionalKey(Schema.Number),
          extrapolate: Schema.optionalKey(Schema.Boolean),
          parcelPoint: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
