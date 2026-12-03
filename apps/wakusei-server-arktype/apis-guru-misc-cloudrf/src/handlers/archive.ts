import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      cid: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ nid: type('string') }))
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
  .input(type({ file: type('string'), fmt: type("'kml' | 'kml' | 'kmzppa' | 'shp' | 'tiff'") }))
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
    type({
      'n?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'e?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      's?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'w?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
