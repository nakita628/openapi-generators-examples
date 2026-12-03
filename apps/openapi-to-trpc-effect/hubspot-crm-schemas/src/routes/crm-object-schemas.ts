import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AssociationDefinitionSchema,
  CollectionResponseObjectSchemaNoPagingSchema,
  ObjectSchemaBatchReadRequestSchema,
  ObjectSchemaEggSchema,
  ObjectSchemaSchema,
  ObjectTypeDefinitionLabelsSchema,
  ObjectTypeDefinitionSchema,
} from '../components'

const t = initTRPC.create()

export const crmObjectSchemasRouter = t.router({
  getCrmObjectSchemas202609Schemas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { jsonSchemaExamples: [null] },
          ),
          includeAssociationDefinitions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [null] }),
          includeAuditMetadata: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [null] }),
          includePropertyDefinitions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseObjectSchemaNoPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjectSchemas202609Schemas: t.procedure
    .input(Schema.toStandardSchemaV1(ObjectSchemaEggSchema))
    .output(Schema.toStandardSchemaV1(ObjectSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjectSchemas202609SchemasBatchRead: t.procedure
    .input(Schema.toStandardSchemaV1(ObjectSchemaBatchReadRequestSchema))
    .output(Schema.toStandardSchemaV1(CollectionResponseObjectSchemaNoPagingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjectSchemas202609SchemasObjectType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          includeAssociationDefinitions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [null] }),
          includeAuditMetadata: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [null] }),
          includePropertyDefinitions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmObjectSchemas202609SchemasObjectType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { jsonSchemaExamples: [null] },
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmObjectSchemas202609SchemasObjectType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          allowsSensitiveProperties: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Determines if the object type can include properties that are marked as sensitive.',
              jsonSchemaExamples: [null],
            }),
          ),
          clearDescription: Schema.Boolean.annotate({
            description: 'Indicates whether the description of the object type should be cleared.',
            jsonSchemaExamples: [null],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A brief explanation of the object type.',
              jsonSchemaExamples: [null],
            }),
          ),
          labels: Schema.optionalKey(ObjectTypeDefinitionLabelsSchema),
          primaryDisplayProperty: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
              jsonSchemaExamples: [null],
            }),
          ),
          requiredProperties: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              description:
                'The names of properties that should be **required** when creating an object of this type.',
              jsonSchemaExamples: [null],
            }),
          ),
          restorable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Specifies if the object type can be restored after being deleted.',
              jsonSchemaExamples: [null],
            }),
          ),
          searchableProperties: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              description:
                "Names of properties that will be indexed for this object type in by HubSpot's product search.",
              jsonSchemaExamples: [null],
            }),
          ),
          secondaryDisplayProperties: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              description:
                'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectTypeDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjectSchemas202609SchemasObjectTypeAssociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          fromObjectTypeId: Schema.String.annotate({
            description: 'ID of the primary object type to link from.',
            jsonSchemaExamples: [null],
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A unique name for this association.',
              jsonSchemaExamples: [null],
            }),
          ),
          toObjectTypeId: Schema.String.annotate({
            description: 'ID of the target object type ID to link to.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmObjectSchemas202609SchemasObjectTypeAssociationsAssociationIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          associationIdentifier: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
