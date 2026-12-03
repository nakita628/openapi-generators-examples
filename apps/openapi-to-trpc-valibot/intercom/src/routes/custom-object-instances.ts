import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        custom_object_type_identifier: v.string(),
        references_contact_id: v.optional(v.string()),
        references_conversation_id: v.optional(v.string()),
        external_id: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(150))),
      }),
    )
    .output(
      v.union([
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
      v.object({
        custom_object_type_identifier: v.string(),
        external_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique identifier for the Custom Object instance in the external system it originated from. The value `reference_not_found` is reserved and is rejected with a `400`. Omitting this field creates a new instance on every request instead of updating an existing one.',
            ),
          ),
        ),
        external_created_at: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The time when the Custom Object instance was created in the external system it originated from. A value that cannot be read as a time is stored as `null` rather than rejected.',
            ),
            v.metadata({ examples: [1571672154] }),
          ),
        ),
        external_updated_at: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The time when the Custom Object instance was last updated in the external system it originated from. A value that cannot be read as a time is stored as `null` rather than rejected.',
            ),
            v.metadata({ examples: [1571672154] }),
          ),
        ),
        custom_attributes: v.optional(
          v.pipe(
            v.nullable(
              v.record(
                v.string(),
                v.union([
                  v.nullable(v.string()),
                  v.pipe(v.number(), v.integer()),
                  v.number(),
                  v.boolean(),
                  v.array(v.string()),
                ]),
              ),
            ),
            v.description(
              'The custom attributes which are set for the Custom Object instance.\n\nEach value must match the type of the attribute it is set on: a string, integer, number or boolean, a Unix timestamp or date string for a datetime attribute, or `null` to clear the attribute. A list attribute takes the label or id of one of its options; a value that matches no option clears the attribute rather than being rejected. A reference attribute takes the Intercom id of the record it points at, or an array of ids for a reference to several records; an id that matches no record is skipped.',
            ),
            v.metadata({ examples: [{ order_number: 'ORDER-12345', total_amount: 99.99 }] }),
          ),
        ),
      }),
    )
    .output(CustomObjectInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomObjectInstancesCustomObjectTypeIdentifier: t.procedure
    .input(
      v.object({
        custom_object_type_identifier: v.string(),
        external_id: v.pipe(
          v.object({ external_id: v.string() }),
          v.description(
            'The unique identifier for the instance in the external system it originated from.',
          ),
        ),
      }),
    )
    .output(CustomObjectInstanceDeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceId: t.procedure
    .input(
      v.object({
        custom_object_type_identifier: v.string(),
        custom_object_instance_id: v.string(),
      }),
    )
    .output(v.union([CustomObjectInstanceSchema, CustomObjectInstanceNotFoundSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceId: t.procedure
    .input(
      v.object({
        custom_object_type_identifier: v.string(),
        custom_object_instance_id: v.string(),
      }),
    )
    .output(CustomObjectInstanceDeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
