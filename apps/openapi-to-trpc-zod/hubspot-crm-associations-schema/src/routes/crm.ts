import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .output(CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectType: t.procedure
    .input(
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
      }),
    )
    .output(CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchCreate:
    t.procedure
      .input(
        z.object({
          fromObjectType: z.string().meta({ examples: [null] }),
          toObjectType: z.string().meta({ examples: [null] }),
          inputs: z
            .array(PublicAssociationDefinitionConfigurationCreateRequestSchema)
            .meta({
              description:
                'An array of PublicAssociationDefinitionConfigurationCreateRequest objects. Each item in the array specifies the configuration details for creating an association definition.',
              examples: [null],
            }),
        }),
      )
      .output(BatchResponsePublicAssociationDefinitionUserConfigurationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchPurge:
    t.procedure
      .input(
        z.object({
          fromObjectType: z.string().meta({ examples: [null] }),
          toObjectType: z.string().meta({ examples: [null] }),
          inputs: z
            .array(PublicAssociationSpecSchema)
            .meta({
              description:
                'An array of PublicAssociationSpec objects, each defining the specifications for an association. This property is required and allows multiple association specifications to be processed in a single batch operation.',
              examples: [null],
            }),
        }),
      )
      .output(BatchResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchUpdate:
    t.procedure
      .input(
        z.object({
          fromObjectType: z.string().meta({ examples: [null] }),
          toObjectType: z.string().meta({ examples: [null] }),
          inputs: z
            .array(PublicAssociationDefinitionConfigurationUpdateRequestSchema)
            .meta({
              description:
                'An array of PublicAssociationDefinitionConfigurationUpdateRequest objects. Each object in the array specifies the configuration details to be updated.',
              examples: [null],
            }),
        }),
      )
      .output(BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCrmAssociations202609FromObjectTypeToObjectTypeLabels: t.procedure
    .input(
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
      }),
    )
    .output(CollectionResponseAssociationSpecWithLabelNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmAssociations202609FromObjectTypeToObjectTypeLabels: t.procedure
    .input(
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
        associationTypeId: z
          .int32()
          .meta({
            description: 'The unique identifier for the association type.',
            examples: [null],
          }),
        inverseLabel: z
          .string()
          .meta({
            description:
              'An optional descriptor for the inverse relationship between associated records.',
            examples: [null],
          })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description:
              'A descriptor that provides context about the relationship between associated records.',
            examples: [null],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmAssociations202609FromObjectTypeToObjectTypeLabels: t.procedure
    .input(
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
        inverseLabel: z
          .string()
          .meta({
            description:
              'An optional descriptor that clarifies the reverse relationship in the association.',
            examples: [null],
          })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description:
              'A descriptor that provides context about the relationship between two associated CRM objects.',
            examples: [null],
          }),
        name: z
          .string()
          .meta({
            description: 'The unique identifier for the association definition.',
            examples: [null],
          }),
      }),
    )
    .output(CollectionResponseAssociationSpecWithLabelNoPagingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmAssociations202609FromObjectTypeToObjectTypeLabelsAssociationTypeId: t.procedure
    .input(
      z.object({
        associationTypeId: z.int32().meta({ examples: [null] }),
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
