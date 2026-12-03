import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        queries: v.optional(v.array(v.string()), []),
        search: v.optional(v.string(), ''),
      }),
    )
    .output(DatabaseListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabases: t.procedure
    .input(
      v.object({
        databaseId: v.pipe(
          v.string(),
          v.description(
            "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Database name. Max length: 128 chars.')),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is the database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
            ),
          ),
        ),
      }),
    )
    .output(DatabaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseId: t.procedure
    .input(v.object({ databaseId: v.string() }))
    .output(DatabaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatabasesDatabaseId: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        name: v.pipe(v.string(), v.description('Database name. Max length: 128 chars.')),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
            ),
          ),
        ),
      }),
    )
    .output(DatabaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasesDatabaseId: t.procedure
    .input(v.object({ databaseId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollections: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        queries: v.optional(v.array(v.string()), []),
        search: v.optional(v.string(), ''),
      }),
    )
    .output(CollectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollections: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.pipe(
          v.string(),
          v.description(
            "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Collection name. Max length: 128 chars.')),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of permissions strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
        documentSecurity: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enables configuring permissions for individual documents. A user needs one of document or collection level permissions to access a document. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is collection enabled? When set to 'disabled', users cannot access the collection but Server SDKs with and API key can still read and write to the collection. No data is lost when this is toggled.",
            ),
          ),
        ),
      }),
    )
    .output(CollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionId: t.procedure
    .input(v.object({ databaseId: v.string(), collectionId: v.string() }))
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatabasesDatabaseIdCollectionsCollectionId: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        name: v.pipe(v.string(), v.description('Collection name. Max length: 128 chars.')),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
        documentSecurity: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enables configuring permissions for individual documents. A user needs one of document or collection level permissions to access a document. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is collection enabled? When set to 'disabled', users cannot access the collection but Server SDKs with and API key can still read and write to the collection. No data is lost when this is toggled.",
            ),
          ),
        ),
      }),
    )
    .output(CollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasesDatabaseIdCollectionsCollectionId: t.procedure
    .input(v.object({ databaseId: v.string(), collectionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionIdAttributes: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        queries: v.optional(v.array(v.string()), []),
      }),
    )
    .output(AttributeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesBoolean: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.pipe(v.string(), v.description('Attribute Key.')),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
            ),
          ),
        ),
        array: v.optional(v.pipe(v.boolean(), v.description('Is attribute an array?'))),
      }),
    )
    .output(AttributeBooleanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanKey: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.string(),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.pipe(
          v.boolean(),
          v.description(
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
          ),
        ),
        newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
      }),
    )
    .output(AttributeBooleanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetime: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.pipe(v.string(), v.description('Attribute Key.')),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Default value for the attribute in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. Cannot be set when attribute is required.',
            ),
          ),
        ),
        array: v.optional(v.pipe(v.boolean(), v.description('Is attribute an array?'))),
      }),
    )
    .output(AttributeDatetimeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeKey: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.string(),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.pipe(
          v.string(),
          v.description(
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
          ),
        ),
        newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
      }),
    )
    .output(AttributeDatetimeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesEmail: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.pipe(v.string(), v.description('Attribute Key.')),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
            ),
          ),
        ),
        array: v.optional(v.pipe(v.boolean(), v.description('Is attribute an array?'))),
      }),
    )
    .output(AttributeEmailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailKey: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.string(),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.pipe(
          v.string(),
          v.description(
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
          ),
        ),
        newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
      }),
    )
    .output(AttributeEmailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesEnum: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.pipe(v.string(), v.description('Attribute Key.')),
        elements: v.pipe(
          v.array(v.string()),
          v.description(
            'Array of elements in enumerated type. Uses length of longest element to determine size. Maximum of 100 elements are allowed, each 255 characters long.',
          ),
        ),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
            ),
          ),
        ),
        array: v.optional(v.pipe(v.boolean(), v.description('Is attribute an array?'))),
      }),
    )
    .output(AttributeEnumSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumKey: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.string(),
        elements: v.pipe(
          v.array(v.string()),
          v.description(
            'Array of elements in enumerated type. Uses length of longest element to determine size. Maximum of 100 elements are allowed, each 255 characters long.',
          ),
        ),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.pipe(
          v.string(),
          v.description(
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
          ),
        ),
        newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
      }),
    )
    .output(AttributeEnumSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesFloat: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.pipe(v.string(), v.description('Attribute Key.')),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        min: v.optional(
          v.pipe(v.number(), v.description('Minimum value to enforce on new documents')),
        ),
        max: v.optional(
          v.pipe(v.number(), v.description('Maximum value to enforce on new documents')),
        ),
        default: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
            ),
          ),
        ),
        array: v.optional(v.pipe(v.boolean(), v.description('Is attribute an array?'))),
      }),
    )
    .output(AttributeFloatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatKey: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.string(),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        min: v.optional(
          v.pipe(v.number(), v.description('Minimum value to enforce on new documents')),
        ),
        max: v.optional(
          v.pipe(v.number(), v.description('Maximum value to enforce on new documents')),
        ),
        default: v.pipe(
          v.number(),
          v.description(
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
          ),
        ),
        newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
      }),
    )
    .output(AttributeFloatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesInteger: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.pipe(v.string(), v.description('Attribute Key.')),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        min: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Minimum value to enforce on new documents'),
          ),
        ),
        max: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum value to enforce on new documents'),
          ),
        ),
        default: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
            ),
          ),
        ),
        array: v.optional(v.pipe(v.boolean(), v.description('Is attribute an array?'))),
      }),
    )
    .output(AttributeIntegerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerKey: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.string(),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        min: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Minimum value to enforce on new documents'),
          ),
        ),
        max: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum value to enforce on new documents'),
          ),
        ),
        default: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
          ),
        ),
        newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
      }),
    )
    .output(AttributeIntegerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesIp: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.pipe(v.string(), v.description('Attribute Key.')),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
            ),
          ),
        ),
        array: v.optional(v.pipe(v.boolean(), v.description('Is attribute an array?'))),
      }),
    )
    .output(AttributeIpSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIpKey: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.string(),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.pipe(
          v.string(),
          v.description(
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
          ),
        ),
        newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
      }),
    )
    .output(AttributeIpSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesRelationship: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        relatedCollectionId: v.pipe(
          v.string(),
          v.description(
            'Related Collection ID. You can create a new collection using the Database service [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection).',
          ),
        ),
        type: v.pipe(
          v.picklist(['oneToOne', 'manyToOne', 'manyToMany', 'oneToMany']),
          v.description('Relation type'),
        ),
        twoWay: v.optional(v.pipe(v.boolean(), v.description('Is Two Way?'))),
        key: v.optional(v.pipe(v.string(), v.description('Attribute Key.'))),
        twoWayKey: v.optional(v.pipe(v.string(), v.description('Two Way Attribute Key.'))),
        onDelete: v.optional(
          v.pipe(
            v.picklist(['cascade', 'restrict', 'setNull']),
            v.description('Constraints option'),
          ),
        ),
      }),
    )
    .output(AttributeRelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesString: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.pipe(v.string(), v.description('Attribute Key.')),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Attribute size for text attributes, in number of characters.'),
        ),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
            ),
          ),
        ),
        array: v.optional(v.pipe(v.boolean(), v.description('Is attribute an array?'))),
        encrypt: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Toggle encryption for the attribute. Encryption enhances security by not storing any plain text values in the database. However, encrypted attributes cannot be queried.',
            ),
          ),
        ),
      }),
    )
    .output(AttributeStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesStringKey: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.string(),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.pipe(
          v.string(),
          v.description(
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum size of the string attribute.'),
          ),
        ),
        newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
      }),
    )
    .output(AttributeStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesUrl: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.pipe(v.string(), v.description('Attribute Key.')),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
            ),
          ),
        ),
        array: v.optional(v.pipe(v.boolean(), v.description('Is attribute an array?'))),
      }),
    )
    .output(AttributeUrlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlKey: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.string(),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.pipe(
          v.string(),
          v.description(
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
          ),
        ),
        newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
      }),
    )
    .output(AttributeUrlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionIdAttributesKey: t.procedure
    .input(v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }))
    .output(
      v.union([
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
    .input(v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyRelationship: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.string(),
        onDelete: v.optional(
          v.pipe(
            v.picklist(['cascade', 'restrict', 'setNull']),
            v.description('Constraints option'),
          ),
        ),
        newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
      }),
    )
    .output(AttributeRelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionIdDocuments: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        queries: v.optional(v.array(v.string()), []),
      }),
    )
    .output(DocumentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatabasesDatabaseIdCollectionsCollectionIdDocuments: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        documents: v.pipe(
          v.array(v.object({})),
          v.description('Array of document data as JSON objects. May contain partial documents.'),
        ),
      }),
    )
    .output(DocumentListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdDocuments: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        documentId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Document ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
            ),
          ),
        ),
        data: v.optional(v.pipe(v.object({}), v.description('Document data as JSON object.'))),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of permissions strings. By default, only the current user is granted all permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
        documents: v.optional(
          v.pipe(v.array(v.object({})), v.description('Array of documents data as JSON objects.')),
        ),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasesDatabaseIdCollectionsCollectionIdDocuments: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        queries: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
            ),
          ),
        ),
      }),
    )
    .output(DocumentListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdDocuments: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        data: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Document data as JSON object. Include only attribute and value pairs to be updated.',
            ),
          ),
        ),
        queries: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
            ),
          ),
        ),
      }),
    )
    .output(DocumentListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        documentId: v.string(),
        queries: v.optional(v.array(v.string()), []),
      }),
    )
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        documentId: v.string(),
        data: v.pipe(
          v.object({}),
          v.description(
            'Document data as JSON object. Include all required attributes of the document to be created or updated.',
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId: t.procedure
    .input(v.object({ databaseId: v.string(), collectionId: v.string(), documentId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        documentId: v.string(),
        data: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Document data as JSON object. Include only attribute and value pairs to be updated.',
            ),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeDecrement: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        documentId: v.string(),
        attribute: v.string(),
        value: v.optional(
          v.pipe(
            v.number(),
            v.description('Value to decrement the attribute by. The value must be a number.'),
          ),
        ),
        min: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Minimum value for the attribute. If the current value is lesser than this value, an exception will be thrown.',
            ),
          ),
        ),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeIncrement: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        documentId: v.string(),
        attribute: v.string(),
        value: v.optional(
          v.pipe(
            v.number(),
            v.description('Value to increment the attribute by. The value must be a number.'),
          ),
        ),
        max: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Maximum value for the attribute. If the current value is greater than this value, an error will be thrown.',
            ),
          ),
        ),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionIdIndexes: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        queries: v.optional(v.array(v.string()), []),
      }),
    )
    .output(IndexListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdIndexes: t.procedure
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.pipe(v.string(), v.description('Index Key.')),
        type: v.pipe(v.picklist(['key', 'fulltext', 'unique']), v.description('Index type.')),
        attributes: v.pipe(
          v.array(v.string()),
          v.description(
            'Array of attributes to index. Maximum of 100 attributes are allowed, each 32 characters long.',
          ),
        ),
        orders: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Array of index orders. Maximum of 100 orders are allowed.'),
          ),
        ),
        lengths: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description('Length of index. Maximum of 100'),
          ),
        ),
      }),
    )
    .output(IndexSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionIdIndexesKey: t.procedure
    .input(v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }))
    .output(IndexSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasesDatabaseIdCollectionsCollectionIdIndexesKey: t.procedure
    .input(v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
