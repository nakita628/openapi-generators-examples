import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CustomObjectInstanceDeletedSchema,
  CustomObjectInstanceNotFoundSchema,
  CustomObjectInstanceSchema,
  CustomObjectInstancesPaginatedListSchema,
} from '../components'

export const getCustomObjectInstancesCustomObjectTypeIdentifier = os
  .route({
    method: 'GET',
    path: '/custom_object_instances/{custom_object_type_identifier}',
    tags: ['Custom Object Instances'],
    summary: 'List Custom Object Instances',
    description:
      'List instances of a custom object type. Three modes are supported:\n- **No filter** — returns all instances for the type.\n- **`references_contact_id`** — returns instances associated with the given contact.\n- **`references_conversation_id`** — returns instances associated with the given conversation.\n\nWhen **`external_id`** is provided, returns a single matching instance (not a list). If no instance matches, the response is still `200`, with the same body the single-instance endpoint returns for a miss.\n\nRequires the `read_conversations`, `read_users_companies`, `read_write_custom_object_instances` or `read_write_users` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    z.object({
      custom_object_type_identifier: z.string(),
      references_contact_id: z.string().exactOptional(),
      references_conversation_id: z.string().exactOptional(),
      external_id: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(150),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.union([
      CustomObjectInstancesPaginatedListSchema,
      CustomObjectInstanceSchema,
      CustomObjectInstanceNotFoundSchema,
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomObjectInstancesCustomObjectTypeIdentifier = os
  .route({
    method: 'POST',
    path: '/custom_object_instances/{custom_object_type_identifier}',
    tags: ['Custom Object Instances'],
    summary: 'Create or Update a Custom Object Instance',
    description:
      'Create or update a custom object instance\n\nRequires the `read_write_custom_object_instances` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    z.object({
      custom_object_type_identifier: z.string(),
      external_id: z
        .string()
        .meta({
          description:
            'A unique identifier for the Custom Object instance in the external system it originated from. The value `reference_not_found` is reserved and is rejected with a `400`. Omitting this field creates a new instance on every request instead of updating an existing one.',
        })
        .exactOptional(),
      external_created_at: z
        .int()
        .nullable()
        .meta({
          description:
            'The time when the Custom Object instance was created in the external system it originated from. A value that cannot be read as a time is stored as `null` rather than rejected.',
          examples: [1571672154],
        })
        .exactOptional(),
      external_updated_at: z
        .int()
        .nullable()
        .meta({
          description:
            'The time when the Custom Object instance was last updated in the external system it originated from. A value that cannot be read as a time is stored as `null` rather than rejected.',
          examples: [1571672154],
        })
        .exactOptional(),
      custom_attributes: z
        .record(
          z.string(),
          z.union([z.string().nullable(), z.int(), z.number(), z.boolean(), z.array(z.string())]),
        )
        .nullable()
        .meta({
          description:
            'The custom attributes which are set for the Custom Object instance.\n\nEach value must match the type of the attribute it is set on: a string, integer, number or boolean, a Unix timestamp or date string for a datetime attribute, or `null` to clear the attribute. A list attribute takes the label or id of one of its options; a value that matches no option clears the attribute rather than being rejected. A reference attribute takes the Intercom id of the record it points at, or an array of ids for a reference to several records; an id that matches no record is skipped.',
          examples: [{ order_number: 'ORDER-12345', total_amount: 99.99 }],
        })
        .exactOptional(),
    }),
  )
  .output(CustomObjectInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustomObjectInstancesCustomObjectTypeIdentifier = os
  .route({
    method: 'DELETE',
    path: '/custom_object_instances/{custom_object_type_identifier}',
    tags: ['Custom Object Instances'],
    summary: 'Delete a Custom Object Instance by External ID',
    description:
      'Delete a single Custom Object instance by external_id.\n\nRequires the `read_write_custom_object_instances` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    z.object({
      custom_object_type_identifier: z.string(),
      external_id: z
        .object({ external_id: z.string() })
        .meta({
          description:
            'The unique identifier for the instance in the external system it originated from.',
        }),
    }),
  )
  .output(CustomObjectInstanceDeletedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceId = os
  .route({
    method: 'GET',
    path: '/custom_object_instances/{custom_object_type_identifier}/{custom_object_instance_id}',
    tags: ['Custom Object Instances'],
    summary: 'Get Custom Object Instance by ID',
    description:
      'Fetch a Custom Object Instance by id.\n\nRequires the `read_conversations`, `read_users_companies`, `read_write_custom_object_instances` or `read_write_users` OAuth scope.\n',
    successDescription:
      'successful. If the custom object type exists but no instance matches, the response is still `200` with `found: false`.',
  })
  .input(
    z.object({ custom_object_type_identifier: z.string(), custom_object_instance_id: z.string() }),
  )
  .output(z.xor([CustomObjectInstanceSchema, CustomObjectInstanceNotFoundSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceId = os
  .route({
    method: 'DELETE',
    path: '/custom_object_instances/{custom_object_type_identifier}/{custom_object_instance_id}',
    tags: ['Custom Object Instances'],
    summary: 'Delete a Custom Object Instance by ID',
    description:
      'Delete a single Custom Object instance using the Intercom defined id.\n\nRequires the `read_write_custom_object_instances` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    z.object({ custom_object_type_identifier: z.string(), custom_object_instance_id: z.string() }),
  )
  .output(CustomObjectInstanceDeletedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
