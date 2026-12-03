import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DataAttributeDataTypeSchema,
  DataAttributeOptionsSchema,
  DataAttributeSchema,
  PolicySchema,
} from '../components'

export const postDataAttributesCreate = os
  .route({
    method: 'POST',
    path: '/dataAttributes.create',
    tags: ['DataAttributes'],
    summary: 'Create a data attribute',
    description: 'Create a new data attribute. Only admins can create data attributes.',
  })
  .input(
    z.object({
      name: z.string().meta({ description: 'Name of the data attribute.', examples: ['Status'] }),
      description: z
        .string()
        .meta({
          description: 'Description of the data attribute.',
          examples: ['The current status of the document.'],
        })
        .exactOptional(),
      dataType: DataAttributeDataTypeSchema,
      options: DataAttributeOptionsSchema.exactOptional(),
      pinned: z
        .boolean()
        .default(false)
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
