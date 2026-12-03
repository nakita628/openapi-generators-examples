import { os } from '@orpc/server'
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

export const getDatabases = os
  .route({
    method: 'GET',
    path: '/databases',
    tags: ['databases'],
    summary: 'List databases',
    description:
      'Get a list of all databases from the current Appwrite project. You can use the search parameter to filter your results.',
    successDescription: 'Databases List',
  })
  .input(
    z.object({
      queries: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default([])
        .exactOptional(),
      search: z.string().default('').exactOptional(),
    }),
  )
  .output(DatabaseListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatabases = os
  .route({
    method: 'POST',
    path: '/databases',
    tags: ['databases'],
    summary: 'Create database',
    description: 'Create a new Database.\n',
    successStatus: 201,
    successDescription: 'Database',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatabasesDatabaseId = os
  .route({
    method: 'GET',
    path: '/databases/{databaseId}',
    tags: ['databases'],
    summary: 'Get database',
    description:
      'Get a database by its unique ID. This endpoint response returns a JSON object with the database metadata.',
    successDescription: 'Database',
  })
  .input(z.object({ databaseId: z.string() }))
  .output(DatabaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDatabasesDatabaseId = os
  .route({
    method: 'PUT',
    path: '/databases/{databaseId}',
    tags: ['databases'],
    summary: 'Update database',
    description: 'Update a database by its unique ID.',
    successDescription: 'Database',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDatabasesDatabaseId = os
  .route({
    method: 'DELETE',
    path: '/databases/{databaseId}',
    tags: ['databases'],
    summary: 'Delete database',
    description:
      'Delete a database by its unique ID. Only API keys with with databases.write scope can delete a database.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(z.object({ databaseId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatabasesDatabaseIdCollections = os
  .route({
    method: 'GET',
    path: '/databases/{databaseId}/collections',
    tags: ['databases'],
    summary: 'List collections',
    description:
      'Get a list of all collections that belong to the provided databaseId. You can use the search parameter to filter your results.',
    successDescription: 'Collections List',
  })
  .input(
    z.object({
      databaseId: z.string(),
      queries: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default([])
        .exactOptional(),
      search: z.string().default('').exactOptional(),
    }),
  )
  .output(CollectionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatabasesDatabaseIdCollections = os
  .route({
    method: 'POST',
    path: '/databases/{databaseId}/collections',
    tags: ['databases'],
    summary: 'Create collection',
    description:
      'Create a new Collection. Before using this route, you should create a new database resource using either a [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection) API or directly from your database console.',
    successStatus: 201,
    successDescription: 'Collection',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatabasesDatabaseIdCollectionsCollectionId = os
  .route({
    method: 'GET',
    path: '/databases/{databaseId}/collections/{collectionId}',
    tags: ['databases'],
    summary: 'Get collection',
    description:
      'Get a collection by its unique ID. This endpoint response returns a JSON object with the collection metadata.',
    successDescription: 'Collection',
  })
  .input(z.object({ databaseId: z.string(), collectionId: z.string() }))
  .output(CollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDatabasesDatabaseIdCollectionsCollectionId = os
  .route({
    method: 'PUT',
    path: '/databases/{databaseId}/collections/{collectionId}',
    tags: ['databases'],
    summary: 'Update collection',
    description: 'Update a collection by its unique ID.',
    successDescription: 'Collection',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDatabasesDatabaseIdCollectionsCollectionId = os
  .route({
    method: 'DELETE',
    path: '/databases/{databaseId}/collections/{collectionId}',
    tags: ['databases'],
    summary: 'Delete collection',
    description:
      'Delete a collection by its unique ID. Only users with write permissions have access to delete this resource.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(z.object({ databaseId: z.string(), collectionId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatabasesDatabaseIdCollectionsCollectionIdAttributes = os
  .route({
    method: 'GET',
    path: '/databases/{databaseId}/collections/{collectionId}/attributes',
    tags: ['databases'],
    summary: 'List attributes',
    description: 'List attributes in the collection.',
    successDescription: 'Attributes List',
  })
  .input(
    z.object({
      databaseId: z.string(),
      collectionId: z.string(),
      queries: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default([])
        .exactOptional(),
    }),
  )
  .output(AttributeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesBoolean = os
  .route({
    method: 'POST',
    path: '/databases/{databaseId}/collections/{collectionId}/attributes/boolean',
    tags: ['databases'],
    summary: 'Create boolean attribute',
    description: 'Create a boolean attribute.\n',
    successStatus: 202,
    successDescription: 'AttributeBoolean',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanKey = os
  .route({
    method: 'PATCH',
    path: '/databases/{databaseId}/collections/{collectionId}/attributes/boolean/{key}',
    tags: ['databases'],
    summary: 'Update boolean attribute',
    description:
      'Update a boolean attribute. Changing the `default` value will not update already existing documents.',
    successDescription: 'AttributeBoolean',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetime = os
  .route({
    method: 'POST',
    path: '/databases/{databaseId}/collections/{collectionId}/attributes/datetime',
    tags: ['databases'],
    summary: 'Create datetime attribute',
    description: 'Create a date time attribute according to the ISO 8601 standard.',
    successStatus: 202,
    successDescription: 'AttributeDatetime',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeKey = os
  .route({
    method: 'PATCH',
    path: '/databases/{databaseId}/collections/{collectionId}/attributes/datetime/{key}',
    tags: ['databases'],
    summary: 'Update dateTime attribute',
    description:
      'Update a date time attribute. Changing the `default` value will not update already existing documents.',
    successDescription: 'AttributeDatetime',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesEmail = os
  .route({
    method: 'POST',
    path: '/databases/{databaseId}/collections/{collectionId}/attributes/email',
    tags: ['databases'],
    summary: 'Create email attribute',
    description: 'Create an email attribute.\n',
    successStatus: 202,
    successDescription: 'AttributeEmail',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailKey = os
  .route({
    method: 'PATCH',
    path: '/databases/{databaseId}/collections/{collectionId}/attributes/email/{key}',
    tags: ['databases'],
    summary: 'Update email attribute',
    description:
      'Update an email attribute. Changing the `default` value will not update already existing documents.\n',
    successDescription: 'AttributeEmail',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesEnum = os
  .route({
    method: 'POST',
    path: '/databases/{databaseId}/collections/{collectionId}/attributes/enum',
    tags: ['databases'],
    summary: 'Create enum attribute',
    description:
      'Create an enumeration attribute. The `elements` param acts as a white-list of accepted values for this attribute. \n',
    successStatus: 202,
    successDescription: 'AttributeEnum',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumKey = os
  .route({
    method: 'PATCH',
    path: '/databases/{databaseId}/collections/{collectionId}/attributes/enum/{key}',
    tags: ['databases'],
    summary: 'Update enum attribute',
    description:
      'Update an enum attribute. Changing the `default` value will not update already existing documents.\n',
    successDescription: 'AttributeEnum',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesFloat = os
  .route({
    method: 'POST',
    path: '/databases/{databaseId}/collections/{collectionId}/attributes/float',
    tags: ['databases'],
    summary: 'Create float attribute',
    description:
      'Create a float attribute. Optionally, minimum and maximum values can be provided.\n',
    successStatus: 202,
    successDescription: 'AttributeFloat',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatKey = os
  .route({
    method: 'PATCH',
    path: '/databases/{databaseId}/collections/{collectionId}/attributes/float/{key}',
    tags: ['databases'],
    summary: 'Update float attribute',
    description:
      'Update a float attribute. Changing the `default` value will not update already existing documents.\n',
    successDescription: 'AttributeFloat',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesInteger = os
  .route({
    method: 'POST',
    path: '/databases/{databaseId}/collections/{collectionId}/attributes/integer',
    tags: ['databases'],
    summary: 'Create integer attribute',
    description:
      'Create an integer attribute. Optionally, minimum and maximum values can be provided.\n',
    successStatus: 202,
    successDescription: 'AttributeInteger',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerKey = os
  .route({
    method: 'PATCH',
    path: '/databases/{databaseId}/collections/{collectionId}/attributes/integer/{key}',
    tags: ['databases'],
    summary: 'Update integer attribute',
    description:
      'Update an integer attribute. Changing the `default` value will not update already existing documents.\n',
    successDescription: 'AttributeInteger',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesIp = os
  .route({
    method: 'POST',
    path: '/databases/{databaseId}/collections/{collectionId}/attributes/ip',
    tags: ['databases'],
    summary: 'Create IP address attribute',
    description: 'Create IP address attribute.\n',
    successStatus: 202,
    successDescription: 'AttributeIP',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIpKey = os
  .route({
    method: 'PATCH',
    path: '/databases/{databaseId}/collections/{collectionId}/attributes/ip/{key}',
    tags: ['databases'],
    summary: 'Update IP address attribute',
    description:
      'Update an ip attribute. Changing the `default` value will not update already existing documents.\n',
    successDescription: 'AttributeIP',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesRelationship = os
  .route({
    method: 'POST',
    path: '/databases/{databaseId}/collections/{collectionId}/attributes/relationship',
    tags: ['databases'],
    summary: 'Create relationship attribute',
    description:
      'Create relationship attribute. [Learn more about relationship attributes](https://appwrite.io/docs/databases-relationships#relationship-attributes).\n',
    successStatus: 202,
    successDescription: 'AttributeRelationship',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesString = os
  .route({
    method: 'POST',
    path: '/databases/{databaseId}/collections/{collectionId}/attributes/string',
    tags: ['databases'],
    summary: 'Create string attribute',
    description: 'Create a string attribute.\n',
    successStatus: 202,
    successDescription: 'AttributeString',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesStringKey = os
  .route({
    method: 'PATCH',
    path: '/databases/{databaseId}/collections/{collectionId}/attributes/string/{key}',
    tags: ['databases'],
    summary: 'Update string attribute',
    description:
      'Update a string attribute. Changing the `default` value will not update already existing documents.\n',
    successDescription: 'AttributeString',
  })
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
      size: z.int().meta({ description: 'Maximum size of the string attribute.' }).exactOptional(),
      newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
    }),
  )
  .output(AttributeStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesUrl = os
  .route({
    method: 'POST',
    path: '/databases/{databaseId}/collections/{collectionId}/attributes/url',
    tags: ['databases'],
    summary: 'Create URL attribute',
    description: 'Create a URL attribute.\n',
    successStatus: 202,
    successDescription: 'AttributeURL',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlKey = os
  .route({
    method: 'PATCH',
    path: '/databases/{databaseId}/collections/{collectionId}/attributes/url/{key}',
    tags: ['databases'],
    summary: 'Update URL attribute',
    description:
      'Update an url attribute. Changing the `default` value will not update already existing documents.\n',
    successDescription: 'AttributeURL',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatabasesDatabaseIdCollectionsCollectionIdAttributesKey = os
  .route({
    method: 'GET',
    path: '/databases/{databaseId}/collections/{collectionId}/attributes/{key}',
    tags: ['databases'],
    summary: 'Get attribute',
    description: 'Get attribute by ID.',
    successDescription:
      'AttributeBoolean, or AttributeInteger, or AttributeFloat, or AttributeEmail, or AttributeEnum, or AttributeURL, or AttributeIP, or AttributeDatetime, or AttributeRelationship, or AttributeString',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDatabasesDatabaseIdCollectionsCollectionIdAttributesKey = os
  .route({
    method: 'DELETE',
    path: '/databases/{databaseId}/collections/{collectionId}/attributes/{key}',
    tags: ['databases'],
    summary: 'Delete attribute',
    description: 'Deletes an attribute.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyRelationship = os
  .route({
    method: 'PATCH',
    path: '/databases/{databaseId}/collections/{collectionId}/attributes/{key}/relationship',
    tags: ['databases'],
    summary: 'Update relationship attribute',
    description:
      'Update relationship attribute. [Learn more about relationship attributes](https://appwrite.io/docs/databases-relationships#relationship-attributes).\n',
    successDescription: 'AttributeRelationship',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatabasesDatabaseIdCollectionsCollectionIdDocuments = os
  .route({
    method: 'GET',
    path: '/databases/{databaseId}/collections/{collectionId}/documents',
    tags: ['databases'],
    summary: 'List documents',
    description:
      "Get a list of all the user's documents in a given collection. You can use the query params to filter your results.",
    successDescription: 'Documents List',
  })
  .input(
    z.object({
      databaseId: z.string(),
      collectionId: z.string(),
      queries: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default([])
        .exactOptional(),
    }),
  )
  .output(DocumentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatabasesDatabaseIdCollectionsCollectionIdDocuments = os
  .route({
    method: 'POST',
    path: '/databases/{databaseId}/collections/{collectionId}/documents',
    tags: ['databases'],
    summary: 'Create document',
    description:
      'Create a new Document. Before using this route, you should create a new collection resource using either a [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection) API or directly from your database console.',
    successStatus: 201,
    successDescription: 'Document',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDatabasesDatabaseIdCollectionsCollectionIdDocuments = os
  .route({
    method: 'PUT',
    path: '/databases/{databaseId}/collections/{collectionId}/documents',
    tags: ['databases'],
    summary: 'Upsert documents',
    description:
      'Create or update Documents. Before using this route, you should create a new collection resource using either a [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection) API or directly from your database console.\n',
    successDescription: 'Documents List',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDatabasesDatabaseIdCollectionsCollectionIdDocuments = os
  .route({
    method: 'DELETE',
    path: '/databases/{databaseId}/collections/{collectionId}/documents',
    tags: ['databases'],
    summary: 'Delete documents',
    description:
      'Bulk delete documents using queries, if no queries are passed then all documents are deleted.',
    successDescription: 'Documents List',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDatabasesDatabaseIdCollectionsCollectionIdDocuments = os
  .route({
    method: 'PATCH',
    path: '/databases/{databaseId}/collections/{collectionId}/documents',
    tags: ['databases'],
    summary: 'Update documents',
    description:
      'Update all documents that match your queries, if no queries are submitted then all documents are updated. You can pass only specific fields to be updated.',
    successDescription: 'Documents List',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId = os
  .route({
    method: 'GET',
    path: '/databases/{databaseId}/collections/{collectionId}/documents/{documentId}',
    tags: ['databases'],
    summary: 'Get document',
    description:
      'Get a document by its unique ID. This endpoint response returns a JSON object with the document data.',
    successDescription: 'Document',
  })
  .input(
    z.object({
      databaseId: z.string(),
      collectionId: z.string(),
      documentId: z.string(),
      queries: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default([])
        .exactOptional(),
    }),
  )
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId = os
  .route({
    method: 'PUT',
    path: '/databases/{databaseId}/collections/{collectionId}/documents/{documentId}',
    tags: ['databases'],
    summary: 'Upsert document',
    description:
      'Create or update a Document. Before using this route, you should create a new collection resource using either a [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection) API or directly from your database console.',
    successDescription: 'Document',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId = os
  .route({
    method: 'DELETE',
    path: '/databases/{databaseId}/collections/{collectionId}/documents/{documentId}',
    tags: ['databases'],
    summary: 'Delete document',
    description: 'Delete a document by its unique ID.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(z.object({ databaseId: z.string(), collectionId: z.string(), documentId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId = os
  .route({
    method: 'PATCH',
    path: '/databases/{databaseId}/collections/{collectionId}/documents/{documentId}',
    tags: ['databases'],
    summary: 'Update document',
    description:
      'Update a document by its unique ID. Using the patch method you can pass only specific fields that will get updated.',
    successDescription: 'Document',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeDecrement =
  os
    .route({
      method: 'PATCH',
      path: '/databases/{databaseId}/collections/{collectionId}/documents/{documentId}/{attribute}/decrement',
      tags: ['databases'],
      summary: 'Decrement document attribute',
      description: 'Decrement a specific attribute of a document by a given value.',
      successDescription: 'Document',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeIncrement =
  os
    .route({
      method: 'PATCH',
      path: '/databases/{databaseId}/collections/{collectionId}/documents/{documentId}/{attribute}/increment',
      tags: ['databases'],
      summary: 'Increment document attribute',
      description: 'Increment a specific attribute of a document by a given value.',
      successDescription: 'Document',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatabasesDatabaseIdCollectionsCollectionIdIndexes = os
  .route({
    method: 'GET',
    path: '/databases/{databaseId}/collections/{collectionId}/indexes',
    tags: ['databases'],
    summary: 'List indexes',
    description: 'List indexes in the collection.',
    successDescription: 'Indexes List',
  })
  .input(
    z.object({
      databaseId: z.string(),
      collectionId: z.string(),
      queries: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default([])
        .exactOptional(),
    }),
  )
  .output(IndexListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatabasesDatabaseIdCollectionsCollectionIdIndexes = os
  .route({
    method: 'POST',
    path: '/databases/{databaseId}/collections/{collectionId}/indexes',
    tags: ['databases'],
    summary: 'Create index',
    description:
      'Creates an index on the attributes listed. Your index should include all the attributes you will query in a single request.\nAttributes can be `key`, `fulltext`, and `unique`.',
    successStatus: 202,
    successDescription: 'Index',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatabasesDatabaseIdCollectionsCollectionIdIndexesKey = os
  .route({
    method: 'GET',
    path: '/databases/{databaseId}/collections/{collectionId}/indexes/{key}',
    tags: ['databases'],
    summary: 'Get index',
    description: 'Get index by ID.',
    successDescription: 'Index',
  })
  .input(z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }))
  .output(IndexSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDatabasesDatabaseIdCollectionsCollectionIdIndexesKey = os
  .route({
    method: 'DELETE',
    path: '/databases/{databaseId}/collections/{collectionId}/indexes/{key}',
    tags: ['databases'],
    summary: 'Delete index',
    description: 'Delete an index.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
