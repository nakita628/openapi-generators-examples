import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const mapRouter = t.router({
  getMapVersionNumberCopyrightsFormat: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(1),
        format: z.enum(['json', 'jsonp', 'xml']).default('xml'),
        callback: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberCopyrightsCaptionFormat: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(1),
        format: z.enum(['json', 'jsonp', 'xml']).default('xml'),
        callback: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberCopyrightsMinLonMinLatMaxLonMaxLatFormat: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(1),
        format: z.enum(['json', 'jsonp', 'xml']).default('xml'),
        minLon: z.number(),
        minLat: z.number(),
        maxLon: z.number(),
        maxLat: z.number(),
        callback: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberCopyrightsZoomXYFormat: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(1),
        format: z.enum(['json', 'jsonp', 'xml']).default('xml'),
        zoom: z.union([
          z.literal(0),
          z.literal(1),
          z.literal(2),
          z.literal(3),
          z.literal(4),
          z.literal(5),
          z.literal(6),
          z.literal(7),
          z.literal(8),
          z.literal(9),
          z.literal(10),
          z.literal(11),
          z.literal(12),
          z.literal(13),
          z.literal(14),
          z.literal(15),
          z.literal(16),
          z.literal(17),
          z.literal(18),
        ]),
        X: z.int(),
        Y: z.int(),
        callback: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberStaticimage: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(1),
        layer: z.enum(['basic', 'hybrid', 'labels']).default('basic').exactOptional(),
        style: z.enum(['main', 'night']).default('main').exactOptional(),
        format: z.enum(['png', 'jpg', 'jpeg']).default('png').exactOptional(),
        zoom: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
            z.literal(8),
            z.literal(9),
            z.literal(10),
            z.literal(11),
            z.literal(12),
            z.literal(13),
            z.literal(14),
            z.literal(15),
            z.literal(16),
            z.literal(17),
            z.literal(18),
            z.literal(19),
            z.literal(20),
            z.literal(21),
            z.literal(22),
          ])
          .default(12)
          .exactOptional(),
        center: z
          .string()
          .regex(/^-*\d+\.*\d*, *-*\d+\.*\d*$/)
          .exactOptional(),
        width: z.int().min(1).max(8192).default(512).exactOptional(),
        height: z.int().min(1).max(8192).default(512).exactOptional(),
        bbox: z
          .string()
          .regex(/^(-*\d+\.*\d*,){3}(-*\d+\.*\d*)$/)
          .exactOptional(),
        view: z.enum(['Unified', 'IN']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberTileLayerStyleZoomXYPbf: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(1),
        layer: z.enum(['basic', 'hybrid', 'labels']),
        style: z.literal('main'),
        zoom: z.union([
          z.literal(0),
          z.literal(1),
          z.literal(2),
          z.literal(3),
          z.literal(4),
          z.literal(5),
          z.literal(6),
          z.literal(7),
          z.literal(8),
          z.literal(9),
          z.literal(10),
          z.literal(11),
          z.literal(12),
          z.literal(13),
          z.literal(14),
          z.literal(15),
          z.literal(16),
          z.literal(17),
          z.literal(18),
          z.literal(19),
          z.literal(20),
          z.literal(21),
          z.literal(22),
        ]),
        X: z.int(),
        Y: z.int(),
        view: z.enum(['Unified', 'IL', 'IN']).exactOptional(),
        language: z.string().default('NGT').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberTileLayerStyleZoomXYFormat: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(1),
        layer: z.enum(['basic', 'hybrid', 'labels']),
        style: z.enum(['main', 'night']),
        zoom: z.union([
          z.literal(0),
          z.literal(1),
          z.literal(2),
          z.literal(3),
          z.literal(4),
          z.literal(5),
          z.literal(6),
          z.literal(7),
          z.literal(8),
          z.literal(9),
          z.literal(10),
          z.literal(11),
          z.literal(12),
          z.literal(13),
          z.literal(14),
          z.literal(15),
          z.literal(16),
          z.literal(17),
          z.literal(18),
          z.literal(19),
          z.literal(20),
          z.literal(21),
          z.literal(22),
        ]),
        X: z.int(),
        Y: z.int(),
        format: z.enum(['jpg', 'png']),
        tileSize: z
          .union([z.literal(256), z.literal(512)])
          .default(256)
          .exactOptional(),
        view: z.enum(['Unified', 'IN']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberWms: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(1),
        request: z.literal('GetMap'),
        srs: z.enum(['EPSG:3857', 'EPSG:4326']),
        bbox: z.string().regex(/^(-*\d+\.*\d*, *){3}(-*\d+\.*\d*)$/),
        width: z.int(),
        height: z.int(),
        format: z.enum(['image/jpeg', 'image/png']),
        layers: z.literal('basic'),
        styles: z.literal('').exactOptional(),
        service: z.literal('WMS').exactOptional(),
        version: z.literal('1.1.1'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberWms: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(1),
        service: z.literal('WMS'),
        request: z.literal('GetCapabilities'),
        version: z.literal('1.1.1').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXml: t.procedure
    .input(
      z.object({ versionNumber: z.literal(1), key: z.string(), wmtsVersion: z.literal('1.0.0') }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
