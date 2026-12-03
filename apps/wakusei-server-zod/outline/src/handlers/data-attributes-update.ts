import { os } from '@orpc/server'
import * as z from 'zod'
import { DataAttributeOptionsSchema, DataAttributeSchema, PolicySchema } from '../components'

export const postDataAttributesUpdate = os
  .route({
    method: 'POST',
    path: '/dataAttributes.update',
    tags: ['DataAttributes'],
    summary: 'Update a data attribute',
    description:
      'Update an existing data attribute. Only admins can update data attributes. Note that the dataType cannot be changed after creation.',
  })
  .input(
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the data attribute.' }),
      name: z.string().meta({ description: 'Name of the data attribute.', examples: ['Status'] }),
      description: z
        .string()
        .meta({ description: 'Description of the data attribute.' })
        .exactOptional(),
      options: DataAttributeOptionsSchema.exactOptional(),
      pinned: z
        .boolean()
        .meta({ description: 'Whether the data attribute is pinned to the top of document.' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: DataAttributeSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
