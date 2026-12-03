import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CustomObjectInstanceDeletedSchema,
  CustomObjectInstanceNotFoundSchema,
  CustomObjectInstanceSchema,
  CustomObjectInstancesPaginatedListSchema,
} from '../components'

const t = initTRPC.create()

export const customObjectInstancesRouter = t.router({
  getCustomObjectInstancesCustomObjectTypeIdentifier: t.procedure
    .input(
      z.object({
        custom_object_type_identifier: z.string(),
        references_contact_id: z.string().exactOptional(),
        references_conversation_id: z.string().exactOptional(),
        external_id: z.string().exactOptional(),
        page: z.int().exactOptional(),
        per_page: z.int().max(150).exactOptional(),
      }),
    )
    .output(
      z.union([
        CustomObjectInstancesPaginatedListSchema,
        CustomObjectInstanceSchema,
        CustomObjectInstanceNotFoundSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomObjectInstancesCustomObjectTypeIdentifier: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomObjectInstancesCustomObjectTypeIdentifier: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceId: t.procedure
    .input(
      z.object({
        custom_object_type_identifier: z.string(),
        custom_object_instance_id: z.string(),
      }),
    )
    .output(z.xor([CustomObjectInstanceSchema, CustomObjectInstanceNotFoundSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceId: t.procedure
    .input(
      z.object({
        custom_object_type_identifier: z.string(),
        custom_object_instance_id: z.string(),
      }),
    )
    .output(CustomObjectInstanceDeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
