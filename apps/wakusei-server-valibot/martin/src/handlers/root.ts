import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSourceIds = os
  .route({
    method: 'GET',
    path: '/{source_ids}',
    tags: ['crate::srv'],
    successDescription: 'TileJSON 3.0.0 metadata for the requested source(s)',
  })
  .input(v.object({ source_ids: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourceIdsZXY = os
  .route({
    method: 'GET',
    path: '/{source_ids}/{z}/{x}/{y}',
    tags: ['crate::srv'],
    successDescription: 'Encoded vector or raster tile',
  })
  .input(
    v.object({
      source_ids: v.string(),
      z: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      x: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      y: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
