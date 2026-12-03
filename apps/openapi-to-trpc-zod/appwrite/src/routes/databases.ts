import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AttributeBooleanSchema,
  AttributeDatetimeSchema,
  AttributeEmailSchema,
  AttributeEnumSchema,
  AttributeFloatSchema,
  AttributeIntegerSchema,
  AttributeIpSchema,
  AttributeListSchema,
  AttributeRelationshipSchema,
  AttributeStringSchema,
  AttributeUrlSchema,
  CollectionListSchema,
  CollectionSchema,
  DatabaseListSchema,
  DatabaseSchema,
  DocumentListSchema,
  DocumentSchema,
  IndexListSchema,
  IndexSchema,
} from '../components'

const t = initTRPC.create()

export const databasesRouter = t.router({
  getDatabases: t.procedure
    .input(
      z.object({
        queries: z.array(z.string()).default([]).exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
    )
    .output(DatabaseListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabases: t.procedure
    .input(
      z.object({
        databaseId: z
          .string()
          .meta({
            description:
              "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Database name. Max length: 128 chars.' }),
        enabled: z
          .boolean()
          .meta({
            description:
              "Is the database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
          })
          .exactOptional(),
      }),
    )
    .output(DatabaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseId: t.procedure
    .input(z.object({ databaseId: z.string() }))
    .output(DatabaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatabasesDatabaseId: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        name: z.string().meta({ description: 'Database name. Max length: 128 chars.' }),
        enabled: z
          .boolean()
          .meta({
            description:
              "Is database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
          })
          .exactOptional(),
      }),
    )
    .output(DatabaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasesDatabaseId: t.procedure
    .input(z.object({ databaseId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollections: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        queries: z.array(z.string()).default([]).exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
    )
    .output(CollectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollections: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z
          .string()
          .meta({
            description:
              "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Collection name. Max length: 128 chars.' }),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'An array of permissions strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          })
          .exactOptional(),
        documentSecurity: z
          .boolean()
          .meta({
            description:
              'Enables configuring permissions for individual documents. A user needs one of document or collection level permissions to access a document. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({
            description:
              "Is collection enabled? When set to 'disabled', users cannot access the collection but Server SDKs with and API key can still read and write to the collection. No data is lost when this is toggled.",
          })
          .exactOptional(),
      }),
    )
    .output(CollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionId: t.procedure
    .input(z.object({ databaseId: z.string(), collectionId: z.string() }))
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatabasesDatabaseIdCollectionsCollectionId: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        name: z.string().meta({ description: 'Collection name. Max length: 128 chars.' }),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          })
          .exactOptional(),
        documentSecurity: z
          .boolean()
          .meta({
            description:
              'Enables configuring permissions for individual documents. A user needs one of document or collection level permissions to access a document. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({
            description:
              "Is collection enabled? When set to 'disabled', users cannot access the collection but Server SDKs with and API key can still read and write to the collection. No data is lost when this is toggled.",
          })
          .exactOptional(),
      }),
    )
    .output(CollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasesDatabaseIdCollectionsCollectionId: t.procedure
    .input(z.object({ databaseId: z.string(), collectionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionIdAttributes: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        queries: z.array(z.string()).default([]).exactOptional(),
      }),
    )
    .output(AttributeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesBoolean: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        key: z.string().meta({ description: 'Attribute Key.' }),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .boolean()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          })
          .exactOptional(),
        array: z.boolean().meta({ description: 'Is attribute an array?' }).exactOptional(),
      }),
    )
    .output(AttributeBooleanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanKey: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        key: z.string(),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .boolean()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
      }),
    )
    .output(AttributeBooleanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetime: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        key: z.string().meta({ description: 'Attribute Key.' }),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .string()
          .meta({
            description:
              'Default value for the attribute in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. Cannot be set when attribute is required.',
          })
          .exactOptional(),
        array: z.boolean().meta({ description: 'Is attribute an array?' }).exactOptional(),
      }),
    )
    .output(AttributeDatetimeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeKey: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        key: z.string(),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .string()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
      }),
    )
    .output(AttributeDatetimeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesEmail: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        key: z.string().meta({ description: 'Attribute Key.' }),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .string()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          })
          .exactOptional(),
        array: z.boolean().meta({ description: 'Is attribute an array?' }).exactOptional(),
      }),
    )
    .output(AttributeEmailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailKey: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        key: z.string(),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .string()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
      }),
    )
    .output(AttributeEmailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesEnum: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        key: z.string().meta({ description: 'Attribute Key.' }),
        elements: z
          .array(z.string())
          .meta({
            description:
              'Array of elements in enumerated type. Uses length of longest element to determine size. Maximum of 100 elements are allowed, each 255 characters long.',
          }),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .string()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          })
          .exactOptional(),
        array: z.boolean().meta({ description: 'Is attribute an array?' }).exactOptional(),
      }),
    )
    .output(AttributeEnumSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumKey: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        key: z.string(),
        elements: z
          .array(z.string())
          .meta({
            description:
              'Array of elements in enumerated type. Uses length of longest element to determine size. Maximum of 100 elements are allowed, each 255 characters long.',
          }),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .string()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
      }),
    )
    .output(AttributeEnumSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesFloat: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        key: z.string().meta({ description: 'Attribute Key.' }),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        min: z
          .number()
          .meta({ description: 'Minimum value to enforce on new documents' })
          .exactOptional(),
        max: z
          .number()
          .meta({ description: 'Maximum value to enforce on new documents' })
          .exactOptional(),
        default: z
          .number()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          })
          .exactOptional(),
        array: z.boolean().meta({ description: 'Is attribute an array?' }).exactOptional(),
      }),
    )
    .output(AttributeFloatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatKey: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        key: z.string(),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        min: z
          .number()
          .meta({ description: 'Minimum value to enforce on new documents' })
          .exactOptional(),
        max: z
          .number()
          .meta({ description: 'Maximum value to enforce on new documents' })
          .exactOptional(),
        default: z
          .number()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
      }),
    )
    .output(AttributeFloatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesInteger: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        key: z.string().meta({ description: 'Attribute Key.' }),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        min: z
          .int()
          .meta({ description: 'Minimum value to enforce on new documents' })
          .exactOptional(),
        max: z
          .int()
          .meta({ description: 'Maximum value to enforce on new documents' })
          .exactOptional(),
        default: z
          .int()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          })
          .exactOptional(),
        array: z.boolean().meta({ description: 'Is attribute an array?' }).exactOptional(),
      }),
    )
    .output(AttributeIntegerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerKey: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        key: z.string(),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        min: z
          .int()
          .meta({ description: 'Minimum value to enforce on new documents' })
          .exactOptional(),
        max: z
          .int()
          .meta({ description: 'Maximum value to enforce on new documents' })
          .exactOptional(),
        default: z
          .int()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
      }),
    )
    .output(AttributeIntegerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesIp: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        key: z.string().meta({ description: 'Attribute Key.' }),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .string()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          })
          .exactOptional(),
        array: z.boolean().meta({ description: 'Is attribute an array?' }).exactOptional(),
      }),
    )
    .output(AttributeIpSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIpKey: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        key: z.string(),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .string()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
      }),
    )
    .output(AttributeIpSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesRelationship: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        relatedCollectionId: z
          .string()
          .meta({
            description:
              'Related Collection ID. You can create a new collection using the Database service [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection).',
          }),
        type: z
          .enum(['oneToOne', 'manyToOne', 'manyToMany', 'oneToMany'])
          .meta({ description: 'Relation type' }),
        twoWay: z.boolean().meta({ description: 'Is Two Way?' }).exactOptional(),
        key: z.string().meta({ description: 'Attribute Key.' }).exactOptional(),
        twoWayKey: z.string().meta({ description: 'Two Way Attribute Key.' }).exactOptional(),
        onDelete: z
          .enum(['cascade', 'restrict', 'setNull'])
          .meta({ description: 'Constraints option' })
          .exactOptional(),
      }),
    )
    .output(AttributeRelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesString: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        key: z.string().meta({ description: 'Attribute Key.' }),
        size: z
          .int()
          .meta({ description: 'Attribute size for text attributes, in number of characters.' }),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .string()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          })
          .exactOptional(),
        array: z.boolean().meta({ description: 'Is attribute an array?' }).exactOptional(),
        encrypt: z
          .boolean()
          .meta({
            description:
              'Toggle encryption for the attribute. Encryption enhances security by not storing any plain text values in the database. However, encrypted attributes cannot be queried.',
          })
          .exactOptional(),
      }),
    )
    .output(AttributeStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesStringKey: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        key: z.string(),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .string()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        size: z
          .int()
          .meta({ description: 'Maximum size of the string attribute.' })
          .exactOptional(),
        newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
      }),
    )
    .output(AttributeStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesUrl: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        key: z.string().meta({ description: 'Attribute Key.' }),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .string()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          })
          .exactOptional(),
        array: z.boolean().meta({ description: 'Is attribute an array?' }).exactOptional(),
      }),
    )
    .output(AttributeUrlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlKey: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        key: z.string(),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .string()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
      }),
    )
    .output(AttributeUrlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionIdAttributesKey: t.procedure
    .input(z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }))
    .output(
      z.xor([
        AttributeBooleanSchema,
        AttributeIntegerSchema,
        AttributeFloatSchema,
        AttributeEmailSchema,
        AttributeEnumSchema,
        AttributeUrlSchema,
        AttributeIpSchema,
        AttributeDatetimeSchema,
        AttributeRelationshipSchema,
        AttributeStringSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasesDatabaseIdCollectionsCollectionIdAttributesKey: t.procedure
    .input(z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyRelationship: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        key: z.string(),
        onDelete: z
          .enum(['cascade', 'restrict', 'setNull'])
          .meta({ description: 'Constraints option' })
          .exactOptional(),
        newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
      }),
    )
    .output(AttributeRelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionIdDocuments: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        queries: z.array(z.string()).default([]).exactOptional(),
      }),
    )
    .output(DocumentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatabasesDatabaseIdCollectionsCollectionIdDocuments: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        documents: z
          .array(z.object({}))
          .meta({
            description: 'Array of document data as JSON objects. May contain partial documents.',
          }),
      }),
    )
    .output(DocumentListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdDocuments: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        documentId: z
          .string()
          .meta({
            description:
              "Document ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          })
          .exactOptional(),
        data: z.object({}).meta({ description: 'Document data as JSON object.' }).exactOptional(),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'An array of permissions strings. By default, only the current user is granted all permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          })
          .exactOptional(),
        documents: z
          .array(z.object({}))
          .meta({ description: 'Array of documents data as JSON objects.' })
          .exactOptional(),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasesDatabaseIdCollectionsCollectionIdDocuments: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        queries: z
          .array(z.string())
          .meta({
            description:
              'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
          })
          .exactOptional(),
      }),
    )
    .output(DocumentListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdDocuments: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        data: z
          .object({})
          .meta({
            description:
              'Document data as JSON object. Include only attribute and value pairs to be updated.',
          })
          .exactOptional(),
        queries: z
          .array(z.string())
          .meta({
            description:
              'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
          })
          .exactOptional(),
      }),
    )
    .output(DocumentListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        documentId: z.string(),
        queries: z.array(z.string()).default([]).exactOptional(),
      }),
    )
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        documentId: z.string(),
        data: z
          .object({})
          .meta({
            description:
              'Document data as JSON object. Include all required attributes of the document to be created or updated.',
          }),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          })
          .exactOptional(),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId: t.procedure
    .input(z.object({ databaseId: z.string(), collectionId: z.string(), documentId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        documentId: z.string(),
        data: z
          .object({})
          .meta({
            description:
              'Document data as JSON object. Include only attribute and value pairs to be updated.',
          })
          .exactOptional(),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          })
          .exactOptional(),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeDecrement: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        documentId: z.string(),
        attribute: z.string(),
        value: z
          .number()
          .meta({ description: 'Value to decrement the attribute by. The value must be a number.' })
          .exactOptional(),
        min: z
          .number()
          .meta({
            description:
              'Minimum value for the attribute. If the current value is lesser than this value, an exception will be thrown.',
          })
          .exactOptional(),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeIncrement: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        documentId: z.string(),
        attribute: z.string(),
        value: z
          .number()
          .meta({ description: 'Value to increment the attribute by. The value must be a number.' })
          .exactOptional(),
        max: z
          .number()
          .meta({
            description:
              'Maximum value for the attribute. If the current value is greater than this value, an error will be thrown.',
          })
          .exactOptional(),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionIdIndexes: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        queries: z.array(z.string()).default([]).exactOptional(),
      }),
    )
    .output(IndexListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdIndexes: t.procedure
    .input(
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        key: z.string().meta({ description: 'Index Key.' }),
        type: z.enum(['key', 'fulltext', 'unique']).meta({ description: 'Index type.' }),
        attributes: z
          .array(z.string())
          .meta({
            description:
              'Array of attributes to index. Maximum of 100 attributes are allowed, each 32 characters long.',
          }),
        orders: z
          .array(z.string())
          .meta({ description: 'Array of index orders. Maximum of 100 orders are allowed.' })
          .exactOptional(),
        lengths: z
          .array(z.int())
          .meta({ description: 'Length of index. Maximum of 100' })
          .exactOptional(),
      }),
    )
    .output(IndexSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionIdIndexesKey: t.procedure
    .input(z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }))
    .output(IndexSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasesDatabaseIdCollectionsCollectionIdIndexesKey: t.procedure
    .input(z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
