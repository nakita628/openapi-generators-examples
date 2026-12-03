import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        archived: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        includeAssociationDefinitions: z
          .boolean()
          .default(true)
          .meta({ examples: [null] })
          .exactOptional(),
        includeAuditMetadata: z
          .boolean()
          .default(true)
          .meta({ examples: [null] })
          .exactOptional(),
        includePropertyDefinitions: z
          .boolean()
          .default(true)
          .meta({ examples: [null] })
          .exactOptional(),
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
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        includeAssociationDefinitions: z
          .boolean()
          .default(true)
          .meta({ examples: [null] })
          .exactOptional(),
        includeAuditMetadata: z
          .boolean()
          .default(true)
          .meta({ examples: [null] })
          .exactOptional(),
        includePropertyDefinitions: z
          .boolean()
          .default(true)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(ObjectSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmObjectSchemas202609SchemasObjectType: t.procedure
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        archived: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmObjectSchemas202609SchemasObjectType: t.procedure
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        allowsSensitiveProperties: z
          .boolean()
          .meta({
            description:
              'Determines if the object type can include properties that are marked as sensitive.',
            examples: [null],
          })
          .exactOptional(),
        clearDescription: z
          .boolean()
          .meta({
            description: 'Indicates whether the description of the object type should be cleared.',
            examples: [null],
          }),
        description: z
          .string()
          .meta({ description: 'A brief explanation of the object type.', examples: [null] })
          .exactOptional(),
        labels: ObjectTypeDefinitionLabelsSchema.exactOptional(),
        primaryDisplayProperty: z
          .string()
          .meta({
            description:
              'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
            examples: [null],
          })
          .exactOptional(),
        requiredProperties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'The names of properties that should be **required** when creating an object of this type.',
            examples: [null],
          })
          .exactOptional(),
        restorable: z
          .boolean()
          .meta({
            description: 'Specifies if the object type can be restored after being deleted.',
            examples: [null],
          })
          .exactOptional(),
        searchableProperties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              "Names of properties that will be indexed for this object type in by HubSpot's product search.",
            examples: [null],
          })
          .exactOptional(),
        secondaryDisplayProperties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(ObjectTypeDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjectSchemas202609SchemasObjectTypeAssociations: t.procedure
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        fromObjectTypeId: z
          .string()
          .meta({ description: 'ID of the primary object type to link from.', examples: [null] }),
        name: z
          .string()
          .meta({ description: 'A unique name for this association.', examples: [null] })
          .exactOptional(),
        toObjectTypeId: z
          .string()
          .meta({ description: 'ID of the target object type ID to link to.', examples: [null] }),
      }),
    )
    .output(AssociationDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmObjectSchemas202609SchemasObjectTypeAssociationsAssociationIdentifier: t.procedure
    .input(
      z.object({
        associationIdentifier: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
