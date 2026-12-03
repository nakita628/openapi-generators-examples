import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        archived: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
        includeAssociationDefinitions: v.pipe(
          v.optional(v.boolean(), true),
          v.metadata({ examples: [null] }),
        ),
        includeAuditMetadata: v.pipe(
          v.optional(v.boolean(), true),
          v.metadata({ examples: [null] }),
        ),
        includePropertyDefinitions: v.pipe(
          v.optional(v.boolean(), true),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(CollectionResponseObjectSchemaNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjectSchemas202609Schemas: t.procedure
    .input(ObjectSchemaEggSchema)
    .output(ObjectSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjectSchemas202609SchemasBatchRead: t.procedure
    .input(ObjectSchemaBatchReadRequestSchema)
    .output(CollectionResponseObjectSchemaNoPagingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjectSchemas202609SchemasObjectType: t.procedure
    .input(
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        includeAssociationDefinitions: v.pipe(
          v.optional(v.boolean(), true),
          v.metadata({ examples: [null] }),
        ),
        includeAuditMetadata: v.pipe(
          v.optional(v.boolean(), true),
          v.metadata({ examples: [null] }),
        ),
        includePropertyDefinitions: v.pipe(
          v.optional(v.boolean(), true),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(ObjectSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmObjectSchemas202609SchemasObjectType: t.procedure
    .input(
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        archived: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmObjectSchemas202609SchemasObjectType: t.procedure
    .input(
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        allowsSensitiveProperties: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Determines if the object type can include properties that are marked as sensitive.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        clearDescription: v.pipe(
          v.boolean(),
          v.description('Indicates whether the description of the object type should be cleared.'),
          v.metadata({ examples: [null] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A brief explanation of the object type.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        labels: v.optional(ObjectTypeDefinitionLabelsSchema),
        primaryDisplayProperty: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        requiredProperties: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.description(
              'The names of properties that should be **required** when creating an object of this type.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        restorable: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Specifies if the object type can be restored after being deleted.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        searchableProperties: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.description(
              "Names of properties that will be indexed for this object type in by HubSpot's product search.",
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        secondaryDisplayProperties: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.description(
              'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(ObjectTypeDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjectSchemas202609SchemasObjectTypeAssociations: t.procedure
    .input(
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        fromObjectTypeId: v.pipe(
          v.string(),
          v.description('ID of the primary object type to link from.'),
          v.metadata({ examples: [null] }),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('A unique name for this association.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        toObjectTypeId: v.pipe(
          v.string(),
          v.description('ID of the target object type ID to link to.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(AssociationDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmObjectSchemas202609SchemasObjectTypeAssociationsAssociationIdentifier: t.procedure
    .input(
      v.object({
        associationIdentifier: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
