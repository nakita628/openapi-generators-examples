import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const namesRouter = t.router({
  getNamesChanges: t.procedure
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'xml', 'kml', 'csv']), 'json'),
        fromDate: v.pipe(v.number(), v.integer()),
        toDate: v.pipe(v.number(), v.integer()),
        featureClass: v.optional(v.string(), '*'),
        featureCategory: v.optional(v.string(), '*'),
        featureType: v.optional(v.string(), '*'),
        sortBy: v.optional(v.picklist(['name', 'featureType', 'decisionDate']), 'name'),
        outputSRS: v.optional(
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(3857),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
          4326,
        ),
        embed: v.optional(v.union([v.literal(0), v.literal(1)])),
        outputStyle: v.optional(v.picklist(['summary', 'detail']), 'summary'),
        itemsPerPage: v.optional(v.pipe(v.number(), v.integer()), 20),
        startIndex: v.optional(v.pipe(v.number(), v.integer()), 1),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesDecisionsRecent: t.procedure
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'xml', 'kml', 'csv']), 'json'),
        days: v.optional(v.pipe(v.number(), v.integer()), 30),
        featureClass: v.optional(v.string(), '*'),
        featureCategory: v.optional(v.string(), '*'),
        featureType: v.optional(v.string(), '*'),
        sortBy: v.optional(v.picklist(['name', 'featureType', 'decisionDate']), 'name'),
        outputSRS: v.optional(
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(3857),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
          4326,
        ),
        embed: v.optional(v.union([v.literal(0), v.literal(1)])),
        outputStyle: v.optional(v.picklist(['summary', 'detail']), 'summary'),
        itemsPerPage: v.optional(v.pipe(v.number(), v.integer()), 20),
        startIndex: v.optional(v.pipe(v.number(), v.integer()), 1),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesDecisionsYear: t.procedure
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'xml', 'kml', 'csv']), 'json'),
        year: v.pipe(v.number(), v.integer()),
        featureClass: v.optional(v.string(), '*'),
        featureCategory: v.optional(v.string(), '*'),
        featureType: v.optional(v.string(), '*'),
        sortBy: v.optional(v.picklist(['name', 'featureType', 'decisionDate']), 'name'),
        outputSRS: v.optional(
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(3857),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
          4326,
        ),
        embed: v.optional(v.union([v.literal(0), v.literal(1)])),
        outputStyle: v.optional(v.picklist(['summary', 'detail']), 'summary'),
        itemsPerPage: v.optional(v.pipe(v.number(), v.integer()), 20),
        startIndex: v.optional(v.pipe(v.number(), v.integer()), 1),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesInside: t.procedure
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'xml', 'kml', 'csv']), 'json'),
        bbox: v.string(),
        featureClass: v.optional(v.string(), '*'),
        featureCategory: v.optional(v.string(), '*'),
        featureType: v.optional(v.string(), '*'),
        sortBy: v.optional(v.picklist(['name', 'featureType', 'decisionDate']), 'name'),
        outputSRS: v.optional(
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(3857),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
          4326,
        ),
        embed: v.optional(v.union([v.literal(0), v.literal(1)])),
        outputStyle: v.optional(v.picklist(['summary', 'detail']), 'summary'),
        itemsPerPage: v.optional(v.pipe(v.number(), v.integer()), 20),
        startIndex: v.optional(v.pipe(v.number(), v.integer()), 1),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesNear: t.procedure
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'xml', 'kml', 'csv']), 'json'),
        featurePoint: v.string(),
        distance: v.string(),
        featureClass: v.optional(v.string(), '*'),
        featureCategory: v.optional(v.string(), '*'),
        featureType: v.optional(v.string(), '*'),
        sortBy: v.optional(v.picklist(['name', 'featureType', 'decisionDate']), 'name'),
        outputSRS: v.optional(
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(3857),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
          4326,
        ),
        embed: v.optional(v.union([v.literal(0), v.literal(1)])),
        outputStyle: v.optional(v.picklist(['summary', 'detail']), 'summary'),
        itemsPerPage: v.optional(v.pipe(v.number(), v.integer()), 20),
        startIndex: v.optional(v.pipe(v.number(), v.integer()), 1),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesNotOfficialSearch: t.procedure
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'xml', 'kml', 'csv']), 'json'),
        name: v.string(),
        exactSpelling: v.optional(v.union([v.literal(0), v.literal(1)]), 0),
        featureClass: v.optional(v.string(), '*'),
        featureCategory: v.optional(v.string(), '*'),
        featureType: v.optional(v.string(), '*'),
        sortBy: v.optional(
          v.picklist(['relevance', 'name', 'featureType', 'decisionDate']),
          'relevance',
        ),
        outputSRS: v.optional(
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(3857),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
          4326,
        ),
        embed: v.optional(v.union([v.literal(0), v.literal(1)])),
        outputStyle: v.optional(v.picklist(['summary', 'detail']), 'summary'),
        itemsPerPage: v.optional(v.pipe(v.number(), v.integer()), 20),
        startIndex: v.optional(v.pipe(v.number(), v.integer()), 1),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesOfficialSearch: t.procedure
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'xml', 'kml', 'csv']), 'json'),
        name: v.string(),
        exactSpelling: v.optional(v.union([v.literal(0), v.literal(1)]), 0),
        featureClass: v.optional(v.string(), '*'),
        featureCategory: v.optional(v.string(), '*'),
        featureType: v.optional(v.string(), '*'),
        sortBy: v.optional(
          v.picklist(['relevance', 'name', 'featureType', 'decisionDate']),
          'relevance',
        ),
        outputSRS: v.optional(
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(3857),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
          4326,
        ),
        embed: v.optional(v.union([v.literal(0), v.literal(1)])),
        outputStyle: v.optional(v.picklist(['summary', 'detail']), 'summary'),
        itemsPerPage: v.optional(v.pipe(v.number(), v.integer()), 20),
        startIndex: v.optional(v.pipe(v.number(), v.integer()), 1),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesSearch: t.procedure
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'xml', 'kml', 'csv']), 'json'),
        name: v.string(),
        exactSpelling: v.optional(v.union([v.literal(0), v.literal(1)]), 0),
        featureClass: v.optional(v.string(), '*'),
        featureCategory: v.optional(v.string(), '*'),
        featureType: v.optional(v.string(), '*'),
        sortBy: v.optional(
          v.picklist(['relevance', 'name', 'featureType', 'decisionDate']),
          'relevance',
        ),
        outputSRS: v.optional(
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(3857),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
          4326,
        ),
        embed: v.optional(v.union([v.literal(0), v.literal(1)])),
        outputStyle: v.optional(v.picklist(['summary', 'detail']), 'summary'),
        itemsPerPage: v.optional(v.pipe(v.number(), v.integer()), 20),
        startIndex: v.optional(v.pipe(v.number(), v.integer()), 1),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesNameIdOutputFormat: t.procedure
    .input(
      v.object({
        nameId: v.pipe(v.number(), v.integer()),
        outputFormat: v.optional(v.picklist(['json', 'xml', 'kml', 'csv', 'html']), 'json'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
