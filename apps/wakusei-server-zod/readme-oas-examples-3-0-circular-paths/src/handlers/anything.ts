import { os } from '@orpc/server'
import * as z from 'zod'
import { OffsetSchema, SalesLineSchema } from '../components'

export const getAnything = os
  .route({ method: 'GET', path: '/anything' })
  .output(
    z.object({
      dateTime: z.iso.datetime({ offset: true }).exactOptional(),
      offsetAfter: OffsetSchema.exactOptional(),
      offsetBefore: OffsetSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnything = os
  .route({ method: 'POST', path: '/anything' })
  .input(z.object({ circular: OffsetSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAnything = os
  .route({
    method: 'PUT',
    path: '/anything',
    description:
      'This operation is different because it has a circular ref array as a parameter and in its response, but not its request body.',
  })
  .output(z.array(SalesLineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
