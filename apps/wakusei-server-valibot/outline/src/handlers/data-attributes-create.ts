import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the data attribute.'),
        v.metadata({ examples: ['Status'] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('Description of the data attribute.'),
          v.metadata({ examples: ['The current status of the document.'] }),
        ),
      ),
      dataType: DataAttributeDataTypeSchema,
      options: v.optional(DataAttributeOptionsSchema),
      pinned: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Whether the data attribute is pinned to the top of document.'),
      ),
    }),
  )
  .output(v.partial(v.object({ data: DataAttributeSchema, policies: v.array(PolicySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
