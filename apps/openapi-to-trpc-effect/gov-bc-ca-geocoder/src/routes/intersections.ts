import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const intersectionsRouter = t.router({
  getIntersectionsNearOutputFormat: t.procedure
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
          minDegree: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(2)),
          ),
          maxDegree: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntersectionsNearestOutputFormat: t.procedure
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
          minDegree: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(2)),
          ),
          maxDegree: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntersectionsWithinOutputFormat: t.procedure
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
            Schema.withDecodingDefault(Effect.succeed(200)),
          ),
          minDegree: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(2)),
          ),
          maxDegree: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntersectionsIntersectionIDOutputFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          intersectionID: Schema.String,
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
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
