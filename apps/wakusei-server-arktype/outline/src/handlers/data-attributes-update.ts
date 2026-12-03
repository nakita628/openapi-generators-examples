import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: type('string.uuid').describe('Unique identifier for the data attribute.'),
      name: type('string').describe('Name of the data attribute.'),
      'description?': type('string').describe('Description of the data attribute.'),
      'options?': DataAttributeOptionsSchema,
      'pinned?': type('boolean').describe(
        'Whether the data attribute is pinned to the top of document.',
      ),
    }),
  )
  .output(type({ 'data?': DataAttributeSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
