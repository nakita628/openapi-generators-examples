import { os } from '@orpc/server'
import * as z from 'zod'

export const getQtlsMappedChrStartStopMapKey = os
  .route({
    method: 'GET',
    path: '/qtls/mapped/{chr}/{start}/{stop}/{mapKey}',
    tags: ['QTL'],
    summary: 'Returns a list QTL for given position and assembly map',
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

export const getQtlsChrStartStopMapKey = os
  .route({
    method: 'GET',
    path: '/qtls/{chr}/{start}/{stop}/{mapKey}',
    tags: ['QTL'],
    summary: 'Returns a list QTL for given position and assembly map',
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

export const getQtlsRgdId = os
  .route({
    method: 'GET',
    path: '/qtls/{rgdId}',
    tags: ['QTL'],
    summary: 'Return a QTL for provided RGD ID',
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
