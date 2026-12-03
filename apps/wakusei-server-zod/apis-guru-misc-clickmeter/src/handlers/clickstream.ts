import { os } from '@orpc/server'
import * as z from 'zod'
import { ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema } from '../components'

export const getClickstream = os
  .route({
    method: 'GET',
    path: '/clickstream',
    tags: ['ClickStream'],
    summary: 'Retrieve the latest list of events of this account. Limited to last 100.',
  })
  .input(
    z.object({
      group: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      datapoint: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      conversion: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(50)
        .exactOptional(),
      filter: z.enum(['', 'spiders', 'uniques', 'nonuniques', 'conversions']).exactOptional(),
    }),
  )
  .output(ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
