import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queries: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
          search: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatabaseListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String.annotate({
            description:
              "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          name: Schema.String.annotate({ description: 'Database name. Max length: 128 chars.' }),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Is the database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatabaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ databaseId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DatabaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatabasesDatabaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          name: Schema.String.annotate({ description: 'Database name. Max length: 128 chars.' }),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Is database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatabaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasesDatabaseId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ databaseId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          queries: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
          search: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String.annotate({
            description:
              "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          name: Schema.String.annotate({ description: 'Collection name. Max length: 128 chars.' }),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'An array of permissions strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            }),
          ),
          documentSecurity: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enables configuring permissions for individual documents. A user needs one of document or collection level permissions to access a document. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Is collection enabled? When set to 'disabled', users cannot access the collection but Server SDKs with and API key can still read and write to the collection. No data is lost when this is toggled.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatabasesDatabaseIdCollectionsCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          name: Schema.String.annotate({ description: 'Collection name. Max length: 128 chars.' }),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            }),
          ),
          documentSecurity: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enables configuring permissions for individual documents. A user needs one of document or collection level permissions to access a document. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Is collection enabled? When set to 'disabled', users cannot access the collection but Server SDKs with and API key can still read and write to the collection. No data is lost when this is toggled.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasesDatabaseIdCollectionsCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionIdAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          queries: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttributeListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesBoolean: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String.annotate({ description: 'Attribute Key.' }),
          required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
          default: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Default value for attribute when not provided. Cannot be set when attribute is required.',
            }),
          ),
          array: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Is attribute an array?' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttributeBooleanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
          required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
          default: Schema.Boolean.annotate({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
          newKey: Schema.optionalKey(Schema.String.annotate({ description: 'New attribute key.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttributeBooleanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String.annotate({ description: 'Attribute Key.' }),
          required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
          default: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Default value for the attribute in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. Cannot be set when attribute is required.',
            }),
          ),
          array: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Is attribute an array?' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttributeDatetimeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
          required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
          default: Schema.String.annotate({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
          newKey: Schema.optionalKey(Schema.String.annotate({ description: 'New attribute key.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttributeDatetimeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String.annotate({ description: 'Attribute Key.' }),
          required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
          default: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Default value for attribute when not provided. Cannot be set when attribute is required.',
            }),
          ),
          array: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Is attribute an array?' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttributeEmailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
          required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
          default: Schema.String.annotate({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
          newKey: Schema.optionalKey(Schema.String.annotate({ description: 'New attribute key.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttributeEmailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesEnum: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String.annotate({ description: 'Attribute Key.' }),
          elements: Schema.Array(Schema.String).annotate({
            description:
              'Array of elements in enumerated type. Uses length of longest element to determine size. Maximum of 100 elements are allowed, each 255 characters long.',
          }),
          required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
          default: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Default value for attribute when not provided. Cannot be set when attribute is required.',
            }),
          ),
          array: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Is attribute an array?' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttributeEnumSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
          elements: Schema.Array(Schema.String).annotate({
            description:
              'Array of elements in enumerated type. Uses length of longest element to determine size. Maximum of 100 elements are allowed, each 255 characters long.',
          }),
          required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
          default: Schema.String.annotate({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
          newKey: Schema.optionalKey(Schema.String.annotate({ description: 'New attribute key.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttributeEnumSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesFloat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String.annotate({ description: 'Attribute Key.' }),
          required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
          min: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Minimum value to enforce on new documents' }),
          ),
          max: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Maximum value to enforce on new documents' }),
          ),
          default: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Default value for attribute when not provided. Cannot be set when attribute is required.',
            }),
          ),
          array: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Is attribute an array?' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttributeFloatSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
          required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
          min: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Minimum value to enforce on new documents' }),
          ),
          max: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Maximum value to enforce on new documents' }),
          ),
          default: Schema.Number.annotate({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
          newKey: Schema.optionalKey(Schema.String.annotate({ description: 'New attribute key.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttributeFloatSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesInteger: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String.annotate({ description: 'Attribute Key.' }),
          required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
          min: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Minimum value to enforce on new documents',
            }),
          ),
          max: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum value to enforce on new documents',
            }),
          ),
          default: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Default value for attribute when not provided. Cannot be set when attribute is required.',
            }),
          ),
          array: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Is attribute an array?' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttributeIntegerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
          required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
          min: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Minimum value to enforce on new documents',
            }),
          ),
          max: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum value to enforce on new documents',
            }),
          ),
          default: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
          newKey: Schema.optionalKey(Schema.String.annotate({ description: 'New attribute key.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttributeIntegerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesIp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String.annotate({ description: 'Attribute Key.' }),
          required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
          default: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Default value for attribute when not provided. Cannot be set when attribute is required.',
            }),
          ),
          array: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Is attribute an array?' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttributeIpSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIpKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
          required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
          default: Schema.String.annotate({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
          newKey: Schema.optionalKey(Schema.String.annotate({ description: 'New attribute key.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttributeIpSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesRelationship: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          relatedCollectionId: Schema.String.annotate({
            description:
              'Related Collection ID. You can create a new collection using the Database service [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection).',
          }),
          type: Schema.Literals(['oneToOne', 'manyToOne', 'manyToMany', 'oneToMany']).annotate({
            description: 'Relation type',
          }),
          twoWay: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is Two Way?' })),
          key: Schema.optionalKey(Schema.String.annotate({ description: 'Attribute Key.' })),
          twoWayKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Two Way Attribute Key.' }),
          ),
          onDelete: Schema.optionalKey(
            Schema.Literals(['cascade', 'restrict', 'setNull']).annotate({
              description: 'Constraints option',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttributeRelationshipSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesString: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String.annotate({ description: 'Attribute Key.' }),
          size: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Attribute size for text attributes, in number of characters.',
          }),
          required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
          default: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Default value for attribute when not provided. Cannot be set when attribute is required.',
            }),
          ),
          array: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Is attribute an array?' }),
          ),
          encrypt: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Toggle encryption for the attribute. Encryption enhances security by not storing any plain text values in the database. However, encrypted attributes cannot be queried.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttributeStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesStringKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
          required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
          default: Schema.String.annotate({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
          size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum size of the string attribute.',
            }),
          ),
          newKey: Schema.optionalKey(Schema.String.annotate({ description: 'New attribute key.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttributeStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String.annotate({ description: 'Attribute Key.' }),
          required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
          default: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Default value for attribute when not provided. Cannot be set when attribute is required.',
            }),
          ),
          array: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Is attribute an array?' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttributeUrlSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
          required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
          default: Schema.String.annotate({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
          newKey: Schema.optionalKey(Schema.String.annotate({ description: 'New attribute key.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttributeUrlSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionIdAttributesKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasesDatabaseIdCollectionsCollectionIdAttributesKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyRelationship: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
          onDelete: Schema.optionalKey(
            Schema.Literals(['cascade', 'restrict', 'setNull']).annotate({
              description: 'Constraints option',
            }),
          ),
          newKey: Schema.optionalKey(Schema.String.annotate({ description: 'New attribute key.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttributeRelationshipSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionIdDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          queries: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatabasesDatabaseIdCollectionsCollectionIdDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          documents: Schema.Array(Schema.Struct({})).annotate({
            description: 'Array of document data as JSON objects. May contain partial documents.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          documentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Document ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
            }),
          ),
          data: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Document data as JSON object.' }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'An array of permissions strings. By default, only the current user is granted all permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            }),
          ),
          documents: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description: 'Array of documents data as JSON objects.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasesDatabaseIdCollectionsCollectionIdDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          queries: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          data: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Document data as JSON object. Include only attribute and value pairs to be updated.',
            }),
          ),
          queries: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          documentId: Schema.String,
          queries: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          documentId: Schema.String,
          data: Schema.Struct({}).annotate({
            description:
              'Document data as JSON object. Include all required attributes of the document to be created or updated.',
          }),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          documentId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          documentId: Schema.String,
          data: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Document data as JSON object. Include only attribute and value pairs to be updated.',
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeDecrement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          documentId: Schema.String,
          attribute: Schema.String,
          value: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Value to decrement the attribute by. The value must be a number.',
            }),
          ),
          min: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Minimum value for the attribute. If the current value is lesser than this value, an exception will be thrown.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeIncrement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          documentId: Schema.String,
          attribute: Schema.String,
          value: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Value to increment the attribute by. The value must be a number.',
            }),
          ),
          max: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Maximum value for the attribute. If the current value is greater than this value, an error will be thrown.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionIdIndexes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          queries: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IndexListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdIndexes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String.annotate({ description: 'Index Key.' }),
          type: Schema.Literals(['key', 'fulltext', 'unique']).annotate({
            description: 'Index type.',
          }),
          attributes: Schema.Array(Schema.String).annotate({
            description:
              'Array of attributes to index. Maximum of 100 attributes are allowed, each 32 characters long.',
          }),
          orders: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Array of index orders. Maximum of 100 orders are allowed.',
            }),
          ),
          lengths: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Length of index. Maximum of 100',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IndexSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionIdIndexesKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasesDatabaseIdCollectionsCollectionIdIndexesKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
