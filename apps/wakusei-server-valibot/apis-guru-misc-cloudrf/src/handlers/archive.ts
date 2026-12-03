import { os } from '@orpc/server'
import * as v from 'valibot'

export const getArchiveDelete = os
  .route({
    method: 'GET',
    path: '/archive/delete',
    tags: ['Manage'],
    summary: 'Delete a calculation from the database.',
    description:
      'Warning! you could lose data. This function will delete the entry from the database and the file from the disk. Accidental deletion can be reversed by contacting support with biscuits who maintain an offsite backup.',
    successDescription: 'Request OK',
  })
  .input(
    v.object({
      cid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArchiveDeleteNetwork = os
  .route({
    method: 'GET',
    path: '/archive/delete/network',
    tags: ['Manage'],
    summary: 'Delete an entire network',
    description:
      'Warning! you could lose data. This function will delete the entry from the database and the file from the disk. Accidental deletion can be reversed by contacting support with biscuits who maintain an offsite backup.',
    successDescription: 'Request OK',
  })
  .input(v.object({ nid: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArchiveExport = os
  .route({
    method: 'GET',
    path: '/archive/export',
    tags: ['Manage'],
    summary: 'Export a calculation in a GIS file format',
    description:
      'Download your data in a format suitable for a third party viewer like Google Earth or ESRI Arcmap.',
    successDescription: 'Request OK',
  })
  .input(v.object({ file: v.string(), fmt: v.picklist(['kml', 'kml', 'kmzppa', 'shp', 'tiff']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArchiveList = os
  .route({
    method: 'GET',
    path: '/archive/list',
    tags: ['Manage'],
    summary: 'List calculations from your archive',
    description:
      "List your area and path calculations, sorted by time and limited to the last few hundred. To fetch all for a given network append a 'net' filter with the network name.",
    successDescription: 'Request OK',
  })
  .input(
    v.object({
      n: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
      ),
      e: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
      ),
      s: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
      ),
      w: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
