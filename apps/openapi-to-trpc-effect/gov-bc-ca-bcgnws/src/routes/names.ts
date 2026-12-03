import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const namesRouter = t.router({
  getNamesChanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals(['json', 'xml', 'kml', 'csv']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          fromDate: Schema.Number.check(Schema.isInt()),
          toDate: Schema.Number.check(Schema.isInt()),
          featureClass: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          featureCategory: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          featureType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          sortBy: Schema.Literals(['name', 'featureType', 'decisionDate']).pipe(
            Schema.withDecodingDefault(Effect.succeed('name')),
          ),
          outputSRS: Schema.Literals([
            4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911,
          ]).pipe(Schema.withDecodingDefault(Effect.succeed(4326))),
          embed: Schema.optionalKey(Schema.Literals([0, 1])),
          outputStyle: Schema.Literals(['summary', 'detail']).pipe(
            Schema.withDecodingDefault(Effect.succeed('summary')),
          ),
          itemsPerPage: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          startIndex: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesDecisionsRecent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals(['json', 'xml', 'kml', 'csv']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          days: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          featureClass: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          featureCategory: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          featureType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          sortBy: Schema.Literals(['name', 'featureType', 'decisionDate']).pipe(
            Schema.withDecodingDefault(Effect.succeed('name')),
          ),
          outputSRS: Schema.Literals([
            4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911,
          ]).pipe(Schema.withDecodingDefault(Effect.succeed(4326))),
          embed: Schema.optionalKey(Schema.Literals([0, 1])),
          outputStyle: Schema.Literals(['summary', 'detail']).pipe(
            Schema.withDecodingDefault(Effect.succeed('summary')),
          ),
          itemsPerPage: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          startIndex: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesDecisionsYear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals(['json', 'xml', 'kml', 'csv']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          year: Schema.Number.check(Schema.isInt()),
          featureClass: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          featureCategory: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          featureType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          sortBy: Schema.Literals(['name', 'featureType', 'decisionDate']).pipe(
            Schema.withDecodingDefault(Effect.succeed('name')),
          ),
          outputSRS: Schema.Literals([
            4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911,
          ]).pipe(Schema.withDecodingDefault(Effect.succeed(4326))),
          embed: Schema.optionalKey(Schema.Literals([0, 1])),
          outputStyle: Schema.Literals(['summary', 'detail']).pipe(
            Schema.withDecodingDefault(Effect.succeed('summary')),
          ),
          itemsPerPage: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          startIndex: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesInside: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals(['json', 'xml', 'kml', 'csv']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          bbox: Schema.String,
          featureClass: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          featureCategory: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          featureType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          sortBy: Schema.Literals(['name', 'featureType', 'decisionDate']).pipe(
            Schema.withDecodingDefault(Effect.succeed('name')),
          ),
          outputSRS: Schema.Literals([
            4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911,
          ]).pipe(Schema.withDecodingDefault(Effect.succeed(4326))),
          embed: Schema.optionalKey(Schema.Literals([0, 1])),
          outputStyle: Schema.Literals(['summary', 'detail']).pipe(
            Schema.withDecodingDefault(Effect.succeed('summary')),
          ),
          itemsPerPage: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          startIndex: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesNear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals(['json', 'xml', 'kml', 'csv']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          featurePoint: Schema.String,
          distance: Schema.String,
          featureClass: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          featureCategory: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          featureType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          sortBy: Schema.Literals(['name', 'featureType', 'decisionDate']).pipe(
            Schema.withDecodingDefault(Effect.succeed('name')),
          ),
          outputSRS: Schema.Literals([
            4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911,
          ]).pipe(Schema.withDecodingDefault(Effect.succeed(4326))),
          embed: Schema.optionalKey(Schema.Literals([0, 1])),
          outputStyle: Schema.Literals(['summary', 'detail']).pipe(
            Schema.withDecodingDefault(Effect.succeed('summary')),
          ),
          itemsPerPage: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          startIndex: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesNotOfficialSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals(['json', 'xml', 'kml', 'csv']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          name: Schema.String,
          exactSpelling: Schema.Literals([0, 1]).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          featureClass: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          featureCategory: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          featureType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          sortBy: Schema.Literals(['relevance', 'name', 'featureType', 'decisionDate']).pipe(
            Schema.withDecodingDefault(Effect.succeed('relevance')),
          ),
          outputSRS: Schema.Literals([
            4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911,
          ]).pipe(Schema.withDecodingDefault(Effect.succeed(4326))),
          embed: Schema.optionalKey(Schema.Literals([0, 1])),
          outputStyle: Schema.Literals(['summary', 'detail']).pipe(
            Schema.withDecodingDefault(Effect.succeed('summary')),
          ),
          itemsPerPage: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          startIndex: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesOfficialSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals(['json', 'xml', 'kml', 'csv']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          name: Schema.String,
          exactSpelling: Schema.Literals([0, 1]).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          featureClass: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          featureCategory: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          featureType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          sortBy: Schema.Literals(['relevance', 'name', 'featureType', 'decisionDate']).pipe(
            Schema.withDecodingDefault(Effect.succeed('relevance')),
          ),
          outputSRS: Schema.Literals([
            4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911,
          ]).pipe(Schema.withDecodingDefault(Effect.succeed(4326))),
          embed: Schema.optionalKey(Schema.Literals([0, 1])),
          outputStyle: Schema.Literals(['summary', 'detail']).pipe(
            Schema.withDecodingDefault(Effect.succeed('summary')),
          ),
          itemsPerPage: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          startIndex: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals(['json', 'xml', 'kml', 'csv']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          name: Schema.String,
          exactSpelling: Schema.Literals([0, 1]).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          featureClass: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          featureCategory: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          featureType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          sortBy: Schema.Literals(['relevance', 'name', 'featureType', 'decisionDate']).pipe(
            Schema.withDecodingDefault(Effect.succeed('relevance')),
          ),
          outputSRS: Schema.Literals([
            4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911,
          ]).pipe(Schema.withDecodingDefault(Effect.succeed(4326))),
          embed: Schema.optionalKey(Schema.Literals([0, 1])),
          outputStyle: Schema.Literals(['summary', 'detail']).pipe(
            Schema.withDecodingDefault(Effect.succeed('summary')),
          ),
          itemsPerPage: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          startIndex: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesNameIdOutputFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nameId: Schema.Number.check(Schema.isInt()),
          outputFormat: Schema.Literals(['json', 'xml', 'kml', 'csv', 'html']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
