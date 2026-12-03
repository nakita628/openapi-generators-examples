import { os } from '@orpc/server'
import * as z from 'zod'

export const getStrainsAll = os
  .route({
    method: 'GET',
    path: '/strains/all',
    tags: ['Rat Strain'],
    summary: 'Return all active strains in RGD',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStrainsChrStartStopMapKey = os
  .route({
    method: 'GET',
    path: '/strains/{chr}/{start}/{stop}/{mapKey}',
    tags: ['Rat Strain'],
    summary: 'Return all active strains by position',
  })
  .input(
    z.object({
      chr: z.string(),
      start: z.coerce.bigint().pipe(z.int64()),
      stop: z.coerce.bigint().pipe(z.int64()),
      mapKey: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStrainsRgdId = os
  .route({
    method: 'GET',
    path: '/strains/{rgdId}',
    tags: ['Rat Strain'],
    summary: 'Return a strain by RGD ID',
  })
  .input(
    z.object({
      rgdId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
