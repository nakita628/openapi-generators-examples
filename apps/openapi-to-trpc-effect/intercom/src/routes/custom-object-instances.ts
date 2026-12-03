import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_type_identifier: Schema.String,
          references_contact_id: Schema.optionalKey(Schema.String),
          references_conversation_id: Schema.optionalKey(Schema.String),
          external_id: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(150)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          CustomObjectInstancesPaginatedListSchema,
          CustomObjectInstanceSchema,
          CustomObjectInstanceNotFoundSchema,
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomObjectInstancesCustomObjectTypeIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_type_identifier: Schema.String,
          external_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique identifier for the Custom Object instance in the external system it originated from. The value `reference_not_found` is reserved and is rejected with a `400`. Omitting this field creates a new instance on every request instead of updating an existing one.',
            }),
          ),
          external_created_at: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'The time when the Custom Object instance was created in the external system it originated from. A value that cannot be read as a time is stored as `null` rather than rejected.',
              jsonSchemaExamples: [1571672154],
            }),
          ),
          external_updated_at: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'The time when the Custom Object instance was last updated in the external system it originated from. A value that cannot be read as a time is stored as `null` rather than rejected.',
              jsonSchemaExamples: [1571672154],
            }),
          ),
          custom_attributes: Schema.optionalKey(
            Schema.NullOr(
              Schema.Record(
                Schema.String,
                Schema.Union([
                  Schema.NullOr(Schema.String),
                  Schema.Number.check(Schema.isInt()),
                  Schema.Number,
                  Schema.Boolean,
                  Schema.Array(Schema.String),
                ]),
              ),
            ).annotate({
              description:
                'The custom attributes which are set for the Custom Object instance.\n\nEach value must match the type of the attribute it is set on: a string, integer, number or boolean, a Unix timestamp or date string for a datetime attribute, or `null` to clear the attribute. A list attribute takes the label or id of one of its options; a value that matches no option clears the attribute rather than being rejected. A reference attribute takes the Intercom id of the record it points at, or an array of ids for a reference to several records; an id that matches no record is skipped.',
              jsonSchemaExamples: [{ order_number: 'ORDER-12345', total_amount: 99.99 }],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectInstanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomObjectInstancesCustomObjectTypeIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_type_identifier: Schema.String,
          external_id: Schema.Struct({ external_id: Schema.String }).annotate({
            description:
              'The unique identifier for the instance in the external system it originated from.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectInstanceDeletedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_type_identifier: Schema.String,
          custom_object_instance_id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([CustomObjectInstanceSchema, CustomObjectInstanceNotFoundSchema]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_type_identifier: Schema.String,
          custom_object_instance_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectInstanceDeletedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
