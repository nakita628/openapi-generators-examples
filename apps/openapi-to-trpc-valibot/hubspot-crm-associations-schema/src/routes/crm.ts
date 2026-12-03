import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchCreate:
    t.procedure
      .input(
        v.object({
          fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
          toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
          inputs: v.pipe(
            v.array(PublicAssociationDefinitionConfigurationCreateRequestSchema),
            v.description(
              'An array of PublicAssociationDefinitionConfigurationCreateRequest objects. Each item in the array specifies the configuration details for creating an association definition.',
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      )
      .output(BatchResponsePublicAssociationDefinitionUserConfigurationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchPurge:
    t.procedure
      .input(
        v.object({
          fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
          toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
          inputs: v.pipe(
            v.array(PublicAssociationSpecSchema),
            v.description(
              'An array of PublicAssociationSpec objects, each defining the specifications for an association. This property is required and allows multiple association specifications to be processed in a single batch operation.',
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      )
      .output(BatchResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchUpdate:
    t.procedure
      .input(
        v.object({
          fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
          toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
          inputs: v.pipe(
            v.array(PublicAssociationDefinitionConfigurationUpdateRequestSchema),
            v.description(
              'An array of PublicAssociationDefinitionConfigurationUpdateRequest objects. Each object in the array specifies the configuration details to be updated.',
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      )
      .output(BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCrmAssociations202609FromObjectTypeToObjectTypeLabels: t.procedure
    .input(
      v.object({
        fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(CollectionResponseAssociationSpecWithLabelNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmAssociations202609FromObjectTypeToObjectTypeLabels: t.procedure
    .input(
      v.object({
        fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        associationTypeId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The unique identifier for the association type.'),
          v.metadata({ examples: [null] }),
        ),
        inverseLabel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional descriptor for the inverse relationship between associated records.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        label: v.pipe(
          v.string(),
          v.description(
            'A descriptor that provides context about the relationship between associated records.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmAssociations202609FromObjectTypeToObjectTypeLabels: t.procedure
    .input(
      v.object({
        fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inverseLabel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional descriptor that clarifies the reverse relationship in the association.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        label: v.pipe(
          v.string(),
          v.description(
            'A descriptor that provides context about the relationship between two associated CRM objects.',
          ),
          v.metadata({ examples: [null] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The unique identifier for the association definition.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(CollectionResponseAssociationSpecWithLabelNoPagingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmAssociations202609FromObjectTypeToObjectTypeLabelsAssociationTypeId: t.procedure
    .input(
      v.object({
        associationTypeId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
