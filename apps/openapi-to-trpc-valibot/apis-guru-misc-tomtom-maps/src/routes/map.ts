import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const mapRouter = t.router({
  getMapVersionNumberCopyrightsFormat: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(1),
        format: v.optional(v.picklist(['json', 'jsonp', 'xml']), 'xml'),
        callback: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberCopyrightsCaptionFormat: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(1),
        format: v.optional(v.picklist(['json', 'jsonp', 'xml']), 'xml'),
        callback: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberCopyrightsMinLonMinLatMaxLonMaxLatFormat: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(1),
        format: v.optional(v.picklist(['json', 'jsonp', 'xml']), 'xml'),
        minLon: v.number(),
        minLat: v.number(),
        maxLon: v.number(),
        maxLat: v.number(),
        callback: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberCopyrightsZoomXYFormat: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(1),
        format: v.optional(v.picklist(['json', 'jsonp', 'xml']), 'xml'),
        zoom: v.union([
          v.literal(0),
          v.literal(1),
          v.literal(2),
          v.literal(3),
          v.literal(4),
          v.literal(5),
          v.literal(6),
          v.literal(7),
          v.literal(8),
          v.literal(9),
          v.literal(10),
          v.literal(11),
          v.literal(12),
          v.literal(13),
          v.literal(14),
          v.literal(15),
          v.literal(16),
          v.literal(17),
          v.literal(18),
        ]),
        X: v.pipe(v.number(), v.integer()),
        Y: v.pipe(v.number(), v.integer()),
        callback: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberStaticimage: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(1),
        layer: v.optional(v.picklist(['basic', 'hybrid', 'labels']), 'basic'),
        style: v.optional(v.picklist(['main', 'night']), 'main'),
        format: v.optional(v.picklist(['png', 'jpg', 'jpeg']), 'png'),
        zoom: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(3),
            v.literal(4),
            v.literal(5),
            v.literal(6),
            v.literal(7),
            v.literal(8),
            v.literal(9),
            v.literal(10),
            v.literal(11),
            v.literal(12),
            v.literal(13),
            v.literal(14),
            v.literal(15),
            v.literal(16),
            v.literal(17),
            v.literal(18),
            v.literal(19),
            v.literal(20),
            v.literal(21),
            v.literal(22),
          ]),
          12,
        ),
        center: v.optional(v.pipe(v.string(), v.regex(/^-*\d+\.*\d*, *-*\d+\.*\d*$/))),
        width: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(8192)), 512),
        height: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(8192)), 512),
        bbox: v.optional(v.pipe(v.string(), v.regex(/^(-*\d+\.*\d*,){3}(-*\d+\.*\d*)$/))),
        view: v.optional(v.picklist(['Unified', 'IN'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberTileLayerStyleZoomXYPbf: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(1),
        layer: v.picklist(['basic', 'hybrid', 'labels']),
        style: v.literal('main'),
        zoom: v.union([
          v.literal(0),
          v.literal(1),
          v.literal(2),
          v.literal(3),
          v.literal(4),
          v.literal(5),
          v.literal(6),
          v.literal(7),
          v.literal(8),
          v.literal(9),
          v.literal(10),
          v.literal(11),
          v.literal(12),
          v.literal(13),
          v.literal(14),
          v.literal(15),
          v.literal(16),
          v.literal(17),
          v.literal(18),
          v.literal(19),
          v.literal(20),
          v.literal(21),
          v.literal(22),
        ]),
        X: v.pipe(v.number(), v.integer()),
        Y: v.pipe(v.number(), v.integer()),
        view: v.optional(v.picklist(['Unified', 'IL', 'IN'])),
        language: v.optional(v.string(), 'NGT'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberTileLayerStyleZoomXYFormat: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(1),
        layer: v.picklist(['basic', 'hybrid', 'labels']),
        style: v.picklist(['main', 'night']),
        zoom: v.union([
          v.literal(0),
          v.literal(1),
          v.literal(2),
          v.literal(3),
          v.literal(4),
          v.literal(5),
          v.literal(6),
          v.literal(7),
          v.literal(8),
          v.literal(9),
          v.literal(10),
          v.literal(11),
          v.literal(12),
          v.literal(13),
          v.literal(14),
          v.literal(15),
          v.literal(16),
          v.literal(17),
          v.literal(18),
          v.literal(19),
          v.literal(20),
          v.literal(21),
          v.literal(22),
        ]),
        X: v.pipe(v.number(), v.integer()),
        Y: v.pipe(v.number(), v.integer()),
        format: v.picklist(['jpg', 'png']),
        tileSize: v.optional(v.union([v.literal(256), v.literal(512)]), 256),
        view: v.optional(v.picklist(['Unified', 'IN'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberWms: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(1),
        request: v.literal('GetMap'),
        srs: v.picklist(['EPSG:3857', 'EPSG:4326']),
        bbox: v.pipe(v.string(), v.regex(/^(-*\d+\.*\d*, *){3}(-*\d+\.*\d*)$/)),
        width: v.pipe(v.number(), v.integer()),
        height: v.pipe(v.number(), v.integer()),
        format: v.picklist(['image/jpeg', 'image/png']),
        layers: v.literal('basic'),
        styles: v.optional(v.literal('')),
        service: v.optional(v.literal('WMS')),
        version: v.literal('1.1.1'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberWms: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(1),
        service: v.literal('WMS'),
        request: v.literal('GetCapabilities'),
        version: v.optional(v.literal('1.1.1')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXml: t.procedure
    .input(
      v.object({ versionNumber: v.literal(1), key: v.string(), wmtsVersion: v.literal('1.0.0') }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
