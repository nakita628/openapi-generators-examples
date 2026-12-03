import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const sitesRouter = t.router({
  getSitesNearOutputFormat: t.procedure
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
          point: Schema.String,
          maxDistance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          outputSRS: Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]).pipe(
            Schema.withDecodingDefault(Effect.succeed(4326)),
          ),
          maxResults: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          locationDescriptor: Schema.Literals([
            'any',
            'accessPoint',
            'frontDoorPoint',
            'parcelPoint',
            'rooftopPoint',
            'routingPoint',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('any'))),
          setBack: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          brief: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          excludeUnits: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          onlyCivic: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesNearestOutputFormat: t.procedure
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
          point: Schema.String,
          maxDistance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          outputSRS: Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]).pipe(
            Schema.withDecodingDefault(Effect.succeed(4326)),
          ),
          locationDescriptor: Schema.Literals([
            'any',
            'accessPoint',
            'frontDoorPoint',
            'parcelPoint',
            'rooftopPoint',
            'routingPoint',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('any'))),
          setBack: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          brief: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          excludeUnits: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          onlyCivic: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesWithinOutputFormat: t.procedure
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
          bbox: Schema.String,
          outputSRS: Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]).pipe(
            Schema.withDecodingDefault(Effect.succeed(4326)),
          ),
          maxResults: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          locationDescriptor: Schema.Literals([
            'any',
            'accessPoint',
            'frontDoorPoint',
            'parcelPoint',
            'rooftopPoint',
            'routingPoint',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('any'))),
          setBack: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          brief: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          excludeUnits: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          onlyCivic: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIDOutputFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          siteID: Schema.String,
          outputFormat: Schema.Literals([
            'json',
            'geojson',
            'xhtml',
            'kml',
            'gml',
            'csv',
            'shpz',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('json'))),
          outputSRS: Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]).pipe(
            Schema.withDecodingDefault(Effect.succeed(4326)),
          ),
          locationDescriptor: Schema.Literals([
            'any',
            'accessPoint',
            'frontDoorPoint',
            'parcelPoint',
            'rooftopPoint',
            'routingPoint',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('any'))),
          brief: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          setBack: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIDSubsitesOutputFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          siteID: Schema.String,
          outputFormat: Schema.Literals([
            'json',
            'geojson',
            'xhtml',
            'kml',
            'gml',
            'csv',
            'shpz',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('json'))),
          outputSRS: Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]).pipe(
            Schema.withDecodingDefault(Effect.succeed(4326)),
          ),
          locationDescriptor: Schema.Literals([
            'any',
            'accessPoint',
            'frontDoorPoint',
            'parcelPoint',
            'rooftopPoint',
            'routingPoint',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('any'))),
          brief: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          setBack: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
