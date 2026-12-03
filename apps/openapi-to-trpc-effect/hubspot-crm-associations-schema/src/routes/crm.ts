import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema,
  BatchResponsePublicAssociationDefinitionUserConfigurationSchema,
  BatchResponseSchema,
  CollectionResponseAssociationSpecWithLabelNoPagingSchema,
  CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema,
  PublicAssociationDefinitionConfigurationCreateRequestSchema,
  PublicAssociationDefinitionConfigurationUpdateRequestSchema,
  PublicAssociationSpecSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmAssociations202609DefinitionsConfigurationsAll: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchCreate:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
            toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
            inputs: Schema.Array(
              PublicAssociationDefinitionConfigurationCreateRequestSchema,
            ).annotate({
              description:
                'An array of PublicAssociationDefinitionConfigurationCreateRequest objects. Each item in the array specifies the configuration details for creating an association definition.',
              jsonSchemaExamples: [null],
            }),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(BatchResponsePublicAssociationDefinitionUserConfigurationSchema),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchPurge:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
            toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
            inputs: Schema.Array(PublicAssociationSpecSchema).annotate({
              description:
                'An array of PublicAssociationSpec objects, each defining the specifications for an association. This property is required and allows multiple association specifications to be processed in a single batch operation.',
              jsonSchemaExamples: [null],
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(BatchResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchUpdate:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
            toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
            inputs: Schema.Array(
              PublicAssociationDefinitionConfigurationUpdateRequestSchema,
            ).annotate({
              description:
                'An array of PublicAssociationDefinitionConfigurationUpdateRequest objects. Each object in the array specifies the configuration details to be updated.',
              jsonSchemaExamples: [null],
            }),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema,
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCrmAssociations202609FromObjectTypeToObjectTypeLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseAssociationSpecWithLabelNoPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmAssociations202609FromObjectTypeToObjectTypeLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          associationTypeId: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'The unique identifier for the association type.',
            jsonSchemaExamples: [null],
          }),
          inverseLabel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional descriptor for the inverse relationship between associated records.',
              jsonSchemaExamples: [null],
            }),
          ),
          label: Schema.String.annotate({
            description:
              'A descriptor that provides context about the relationship between associated records.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmAssociations202609FromObjectTypeToObjectTypeLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          inverseLabel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional descriptor that clarifies the reverse relationship in the association.',
              jsonSchemaExamples: [null],
            }),
          ),
          label: Schema.String.annotate({
            description:
              'A descriptor that provides context about the relationship between two associated CRM objects.',
            jsonSchemaExamples: [null],
          }),
          name: Schema.String.annotate({
            description: 'The unique identifier for the association definition.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseAssociationSpecWithLabelNoPagingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmAssociations202609FromObjectTypeToObjectTypeLabelsAssociationTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          associationTypeId: Schema.Number.check(Schema.isInt32()).annotate({
            jsonSchemaExamples: [null],
          }),
          fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
