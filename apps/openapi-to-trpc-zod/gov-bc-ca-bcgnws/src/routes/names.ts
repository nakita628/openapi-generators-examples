import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const namesRouter = t.router({
  getNamesChanges: t.procedure
    .input(
      z.object({
        outputFormat: z.enum(['json', 'xml', 'kml', 'csv']).default('json'),
        fromDate: z.int(),
        toDate: z.int(),
        featureClass: z.string().default('*').exactOptional(),
        featureCategory: z.string().default('*').exactOptional(),
        featureType: z.string().default('*').exactOptional(),
        sortBy: z.enum(['name', 'featureType', 'decisionDate']).default('name').exactOptional(),
        outputSRS: z
          .union([
            z.literal(4326),
            z.literal(4269),
            z.literal(3005),
            z.literal(3857),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ])
          .default(4326)
          .exactOptional(),
        embed: z.union([z.literal(0), z.literal(1)]).exactOptional(),
        outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
        itemsPerPage: z.int().default(20).exactOptional(),
        startIndex: z.int().default(1).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesDecisionsRecent: t.procedure
    .input(
      z.object({
        outputFormat: z.enum(['json', 'xml', 'kml', 'csv']).default('json'),
        days: z.int().default(30),
        featureClass: z.string().default('*').exactOptional(),
        featureCategory: z.string().default('*').exactOptional(),
        featureType: z.string().default('*').exactOptional(),
        sortBy: z.enum(['name', 'featureType', 'decisionDate']).default('name').exactOptional(),
        outputSRS: z
          .union([
            z.literal(4326),
            z.literal(4269),
            z.literal(3005),
            z.literal(3857),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ])
          .default(4326)
          .exactOptional(),
        embed: z.union([z.literal(0), z.literal(1)]).exactOptional(),
        outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
        itemsPerPage: z.int().default(20).exactOptional(),
        startIndex: z.int().default(1).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesDecisionsYear: t.procedure
    .input(
      z.object({
        outputFormat: z.enum(['json', 'xml', 'kml', 'csv']).default('json'),
        year: z.int(),
        featureClass: z.string().default('*').exactOptional(),
        featureCategory: z.string().default('*').exactOptional(),
        featureType: z.string().default('*').exactOptional(),
        sortBy: z.enum(['name', 'featureType', 'decisionDate']).default('name').exactOptional(),
        outputSRS: z
          .union([
            z.literal(4326),
            z.literal(4269),
            z.literal(3005),
            z.literal(3857),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ])
          .default(4326)
          .exactOptional(),
        embed: z.union([z.literal(0), z.literal(1)]).exactOptional(),
        outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
        itemsPerPage: z.int().default(20).exactOptional(),
        startIndex: z.int().default(1).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesInside: t.procedure
    .input(
      z.object({
        outputFormat: z.enum(['json', 'xml', 'kml', 'csv']).default('json'),
        bbox: z.string(),
        featureClass: z.string().default('*').exactOptional(),
        featureCategory: z.string().default('*').exactOptional(),
        featureType: z.string().default('*').exactOptional(),
        sortBy: z.enum(['name', 'featureType', 'decisionDate']).default('name').exactOptional(),
        outputSRS: z
          .union([
            z.literal(4326),
            z.literal(4269),
            z.literal(3005),
            z.literal(3857),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ])
          .default(4326)
          .exactOptional(),
        embed: z.union([z.literal(0), z.literal(1)]).exactOptional(),
        outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
        itemsPerPage: z.int().default(20).exactOptional(),
        startIndex: z.int().default(1).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesNear: t.procedure
    .input(
      z.object({
        outputFormat: z.enum(['json', 'xml', 'kml', 'csv']).default('json'),
        featurePoint: z.string(),
        distance: z.string(),
        featureClass: z.string().default('*').exactOptional(),
        featureCategory: z.string().default('*').exactOptional(),
        featureType: z.string().default('*').exactOptional(),
        sortBy: z.enum(['name', 'featureType', 'decisionDate']).default('name').exactOptional(),
        outputSRS: z
          .union([
            z.literal(4326),
            z.literal(4269),
            z.literal(3005),
            z.literal(3857),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ])
          .default(4326)
          .exactOptional(),
        embed: z.union([z.literal(0), z.literal(1)]).exactOptional(),
        outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
        itemsPerPage: z.int().default(20).exactOptional(),
        startIndex: z.int().default(1).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesNotOfficialSearch: t.procedure
    .input(
      z.object({
        outputFormat: z.enum(['json', 'xml', 'kml', 'csv']).default('json'),
        name: z.string(),
        exactSpelling: z
          .union([z.literal(0), z.literal(1)])
          .default(0)
          .exactOptional(),
        featureClass: z.string().default('*').exactOptional(),
        featureCategory: z.string().default('*').exactOptional(),
        featureType: z.string().default('*').exactOptional(),
        sortBy: z
          .enum(['relevance', 'name', 'featureType', 'decisionDate'])
          .default('relevance')
          .exactOptional(),
        outputSRS: z
          .union([
            z.literal(4326),
            z.literal(4269),
            z.literal(3005),
            z.literal(3857),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ])
          .default(4326)
          .exactOptional(),
        embed: z.union([z.literal(0), z.literal(1)]).exactOptional(),
        outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
        itemsPerPage: z.int().default(20).exactOptional(),
        startIndex: z.int().default(1).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesOfficialSearch: t.procedure
    .input(
      z.object({
        outputFormat: z.enum(['json', 'xml', 'kml', 'csv']).default('json'),
        name: z.string(),
        exactSpelling: z
          .union([z.literal(0), z.literal(1)])
          .default(0)
          .exactOptional(),
        featureClass: z.string().default('*').exactOptional(),
        featureCategory: z.string().default('*').exactOptional(),
        featureType: z.string().default('*').exactOptional(),
        sortBy: z
          .enum(['relevance', 'name', 'featureType', 'decisionDate'])
          .default('relevance')
          .exactOptional(),
        outputSRS: z
          .union([
            z.literal(4326),
            z.literal(4269),
            z.literal(3005),
            z.literal(3857),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ])
          .default(4326)
          .exactOptional(),
        embed: z.union([z.literal(0), z.literal(1)]).exactOptional(),
        outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
        itemsPerPage: z.int().default(20).exactOptional(),
        startIndex: z.int().default(1).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesSearch: t.procedure
    .input(
      z.object({
        outputFormat: z.enum(['json', 'xml', 'kml', 'csv']).default('json'),
        name: z.string(),
        exactSpelling: z
          .union([z.literal(0), z.literal(1)])
          .default(0)
          .exactOptional(),
        featureClass: z.string().default('*').exactOptional(),
        featureCategory: z.string().default('*').exactOptional(),
        featureType: z.string().default('*').exactOptional(),
        sortBy: z
          .enum(['relevance', 'name', 'featureType', 'decisionDate'])
          .default('relevance')
          .exactOptional(),
        outputSRS: z
          .union([
            z.literal(4326),
            z.literal(4269),
            z.literal(3005),
            z.literal(3857),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ])
          .default(4326)
          .exactOptional(),
        embed: z.union([z.literal(0), z.literal(1)]).exactOptional(),
        outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
        itemsPerPage: z.int().default(20).exactOptional(),
        startIndex: z.int().default(1).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesNameIdOutputFormat: t.procedure
    .input(
      z.object({
        nameId: z.int(),
        outputFormat: z.enum(['json', 'xml', 'kml', 'csv', 'html']).default('json'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
