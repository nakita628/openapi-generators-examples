import { os } from '@orpc/server'
import * as z from 'zod'

export const getSourceIds = os
  .route({
    method: 'GET',
    path: '/{source_ids}',
    tags: ['crate::srv'],
    successDescription: 'TileJSON 3.0.0 metadata for the requested source(s)',
  })
  .input(z.object({ source_ids: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourceIdsZXY = os
  .route({
    method: 'GET',
    path: '/{source_ids}/{z}/{x}/{y}',
    tags: ['crate::srv'],
    successDescription: 'Encoded vector or raster tile',
  })
  .input(
    z.object({
      source_ids: z.string(),
      z: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      ),
      x: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      ),
      y: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
