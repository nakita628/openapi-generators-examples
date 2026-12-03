import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  postAnythingAllParamTypesIdId2: oc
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
    ),
}
