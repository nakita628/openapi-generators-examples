import { os } from '@orpc/server'
import * as z from 'zod'
import { DataAttributeSchema } from '../components'

export const postDataAttributesInfo = os
  .route({
    method: 'POST',
    path: '/dataAttributes.info',
    tags: ['DataAttributes'],
    summary: 'Retrieve a data attribute',
    description: 'Retrieve a data attribute by its unique identifier.',
  })
  .input(
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the data attribute.' }) }),
  )
  .output(z.object({ data: DataAttributeSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
