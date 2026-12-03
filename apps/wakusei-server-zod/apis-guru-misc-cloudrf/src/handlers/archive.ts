import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      cid: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
  .input(z.object({ nid: z.string() }))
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
  .input(z.object({ file: z.string(), fmt: z.enum(['kml', 'kml', 'kmzppa', 'shp', 'tiff']) }))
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
    z.object({
      n: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      e: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      s: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      w: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
