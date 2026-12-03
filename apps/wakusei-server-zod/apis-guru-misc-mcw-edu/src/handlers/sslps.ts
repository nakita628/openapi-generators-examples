import { os } from '@orpc/server'
import * as z from 'zod'

export const getSslpsMappedChrStartStopMapKey = os
  .route({
    method: 'GET',
    path: '/sslps/mapped/{chr}/{start}/{stop}/{mapKey}',
    tags: ['SSLP'],
    summary: 'Returns a list SSLP for given position and assembly map',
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
