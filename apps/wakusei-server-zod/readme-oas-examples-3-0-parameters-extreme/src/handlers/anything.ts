import { os } from '@orpc/server'
import * as z from 'zod'

export const postAnythingAllParamTypesIdId2 = os
  .route({
    method: 'POST',
    path: '/anything/all-param-types/{id}/{id2}',
    summary: 'Utilizes all available parameter types.',
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      id2: z.coerce.bigint().pipe(z.int64()),
      queryParam: z.string().exactOptional(),
      queryParam2: z.string().exactOptional(),
      name: z.string().exactOptional(),
      status: z
        .enum(['available', 'pending', 'sold'])
        .meta({ description: 'An enum with available options' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
