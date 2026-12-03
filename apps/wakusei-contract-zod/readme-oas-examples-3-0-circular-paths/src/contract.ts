import { oc } from '@orpc/contract'
import * as z from 'zod'
import { OffsetSchema, SalesLineSchema } from './components'

export const contract = {
  getAnything: oc
    .route({ method: 'GET', path: '/anything' })
    .output(
      z.object({
        dateTime: z.iso.datetime({ offset: true }).exactOptional(),
        offsetAfter: OffsetSchema.exactOptional(),
        offsetBefore: OffsetSchema.exactOptional(),
      }),
    ),
  postAnything: oc
    .route({ method: 'POST', path: '/anything' })
    .input(z.object({ circular: OffsetSchema.exactOptional() })),
  putAnything: oc
    .route({
      method: 'PUT',
      path: '/anything',
      description:
        'This operation is different because it has a circular ref array as a parameter and in its response, but not its request body.',
    })
    .output(z.array(SalesLineSchema)),
}
