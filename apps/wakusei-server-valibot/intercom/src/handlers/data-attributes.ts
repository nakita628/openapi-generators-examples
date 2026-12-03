import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateDataAttributeRequestSchema,
  DataAttributeListSchema,
  DataAttributeSchema,
} from '../components'

export const getDataAttributes = os
  .route({
    method: 'GET',
    path: '/data_attributes',
    tags: ['Data Attributes'],
    summary: 'List all data attributes',
    description:
      'You can fetch a list of all data attributes belonging to a workspace for contacts or companies.\n\n{% admonition type="warning" %}\nConversation attributes are no longer returned by this endpoint. Calling without a `model` parameter no longer includes them, and `model=conversation` returns a `422` error. Use `GET /conversations/attributes` instead.\n{% /admonition %}\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      model: v.optional(v.picklist(['contact', 'company'])),
      include_archived: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(DataAttributeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataAttributes = os
  .route({
    method: 'POST',
    path: '/data_attributes',
    tags: ['Data Attributes'],
    summary: 'Create a data attribute',
    description:
      'You can create a data attributes for a `contact` or a `company`.\n\nRequires the `write_attributes` OAuth scope.\n',
    successDescription: 'Successful',
  })
  .input(CreateDataAttributeRequestSchema)
  .output(DataAttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataAttributesDataAttributeId = os
  .route({
    method: 'PUT',
    path: '/data_attributes/{data_attribute_id}',
    tags: ['Data Attributes'],
    summary: 'Update a data attribute',
    description:
      "\nYou can update a data attribute.\n\n> 🚧 Updating the data type is not possible\n>\n> It is currently a dangerous action to execute changing a data attribute's type via the API. You will need to update the type via the UI instead.\n\nYou can also send this request with `PATCH`; it behaves the same as `PUT`.\n\nRequires the `write_attributes` OAuth scope.\n",
    successDescription: 'Successful',
  })
  .input(
    v.object({
      data_attribute_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      archived: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the attribute is to be archived or not.'),
          v.metadata({ examples: [false] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('The readable description you see in the UI for the attribute.'),
          v.metadata({ examples: ['My Data Attribute Description'] }),
        ),
      ),
      messenger_writable: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Can this attribute be updated by the Messenger'),
          v.metadata({ examples: [false] }),
        ),
      ),
    }),
  )
  .output(DataAttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
