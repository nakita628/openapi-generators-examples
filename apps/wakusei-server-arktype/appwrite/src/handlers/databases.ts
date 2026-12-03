import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': type('string'),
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
    type({
      databaseId: type('string').describe(
        "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Database name. Max length: 128 chars.'),
      'enabled?': type('boolean').describe(
        "Is the database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
      ),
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
  .input(type({ databaseId: type('string') }))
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
    type({
      databaseId: type('string'),
      name: type('string').describe('Database name. Max length: 128 chars.'),
      'enabled?': type('boolean').describe(
        "Is database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
      ),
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
  .input(type({ databaseId: type('string') }))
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
    type({
      databaseId: type('string'),
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': type('string'),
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
    type({
      databaseId: type('string'),
      collectionId: type('string').describe(
        "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Collection name. Max length: 128 chars.'),
      'permissions?': type('string[]').describe(
        'An array of permissions strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
      'documentSecurity?': type('boolean').describe(
        'Enables configuring permissions for individual documents. A user needs one of document or collection level permissions to access a document. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
      'enabled?': type('boolean').describe(
        "Is collection enabled? When set to 'disabled', users cannot access the collection but Server SDKs with and API key can still read and write to the collection. No data is lost when this is toggled.",
      ),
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
  .input(type({ databaseId: type('string'), collectionId: type('string') }))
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      name: type('string').describe('Collection name. Max length: 128 chars.'),
      'permissions?': type('string[]').describe(
        'An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
      'documentSecurity?': type('boolean').describe(
        'Enables configuring permissions for individual documents. A user needs one of document or collection level permissions to access a document. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
      'enabled?': type('boolean').describe(
        "Is collection enabled? When set to 'disabled', users cannot access the collection but Server SDKs with and API key can still read and write to the collection. No data is lost when this is toggled.",
      ),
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
  .input(type({ databaseId: type('string'), collectionId: type('string') }))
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      key: type('string').describe('Attribute Key.'),
      required: type('boolean').describe('Is attribute required?'),
      'default?': type('boolean').describe(
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
      ),
      'array?': type('boolean').describe('Is attribute an array?'),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      key: type('string'),
      required: type('boolean').describe('Is attribute required?'),
      default: type('boolean').describe(
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
      ),
      'newKey?': type('string').describe('New attribute key.'),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      key: type('string').describe('Attribute Key.'),
      required: type('boolean').describe('Is attribute required?'),
      'default?': type('string').describe(
        'Default value for the attribute in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. Cannot be set when attribute is required.',
      ),
      'array?': type('boolean').describe('Is attribute an array?'),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      key: type('string'),
      required: type('boolean').describe('Is attribute required?'),
      default: type('string').describe(
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
      ),
      'newKey?': type('string').describe('New attribute key.'),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      key: type('string').describe('Attribute Key.'),
      required: type('boolean').describe('Is attribute required?'),
      'default?': type('string').describe(
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
      ),
      'array?': type('boolean').describe('Is attribute an array?'),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      key: type('string'),
      required: type('boolean').describe('Is attribute required?'),
      default: type('string').describe(
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
      ),
      'newKey?': type('string').describe('New attribute key.'),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      key: type('string').describe('Attribute Key.'),
      elements: type('string[]').describe(
        'Array of elements in enumerated type. Uses length of longest element to determine size. Maximum of 100 elements are allowed, each 255 characters long.',
      ),
      required: type('boolean').describe('Is attribute required?'),
      'default?': type('string').describe(
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
      ),
      'array?': type('boolean').describe('Is attribute an array?'),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      key: type('string'),
      elements: type('string[]').describe(
        'Array of elements in enumerated type. Uses length of longest element to determine size. Maximum of 100 elements are allowed, each 255 characters long.',
      ),
      required: type('boolean').describe('Is attribute required?'),
      default: type('string').describe(
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
      ),
      'newKey?': type('string').describe('New attribute key.'),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      key: type('string').describe('Attribute Key.'),
      required: type('boolean').describe('Is attribute required?'),
      'min?': type('number').describe('Minimum value to enforce on new documents'),
      'max?': type('number').describe('Maximum value to enforce on new documents'),
      'default?': type('number').describe(
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
      ),
      'array?': type('boolean').describe('Is attribute an array?'),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      key: type('string'),
      required: type('boolean').describe('Is attribute required?'),
      'min?': type('number').describe('Minimum value to enforce on new documents'),
      'max?': type('number').describe('Maximum value to enforce on new documents'),
      default: type('number').describe(
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
      ),
      'newKey?': type('string').describe('New attribute key.'),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      key: type('string').describe('Attribute Key.'),
      required: type('boolean').describe('Is attribute required?'),
      'min?': type('number.integer').describe('Minimum value to enforce on new documents'),
      'max?': type('number.integer').describe('Maximum value to enforce on new documents'),
      'default?': type('number.integer').describe(
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
      ),
      'array?': type('boolean').describe('Is attribute an array?'),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      key: type('string'),
      required: type('boolean').describe('Is attribute required?'),
      'min?': type('number.integer').describe('Minimum value to enforce on new documents'),
      'max?': type('number.integer').describe('Maximum value to enforce on new documents'),
      default: type('number.integer').describe(
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
      ),
      'newKey?': type('string').describe('New attribute key.'),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      key: type('string').describe('Attribute Key.'),
      required: type('boolean').describe('Is attribute required?'),
      'default?': type('string').describe(
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
      ),
      'array?': type('boolean').describe('Is attribute an array?'),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      key: type('string'),
      required: type('boolean').describe('Is attribute required?'),
      default: type('string').describe(
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
      ),
      'newKey?': type('string').describe('New attribute key.'),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      relatedCollectionId: type('string').describe(
        'Related Collection ID. You can create a new collection using the Database service [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection).',
      ),
      type: type("'oneToOne' | 'manyToOne' | 'manyToMany' | 'oneToMany'").describe('Relation type'),
      'twoWay?': type('boolean').describe('Is Two Way?'),
      'key?': type('string').describe('Attribute Key.'),
      'twoWayKey?': type('string').describe('Two Way Attribute Key.'),
      'onDelete?': type("'cascade' | 'restrict' | 'setNull'").describe('Constraints option'),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      key: type('string').describe('Attribute Key.'),
      size: type('number.integer').describe(
        'Attribute size for text attributes, in number of characters.',
      ),
      required: type('boolean').describe('Is attribute required?'),
      'default?': type('string').describe(
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
      ),
      'array?': type('boolean').describe('Is attribute an array?'),
      'encrypt?': type('boolean').describe(
        'Toggle encryption for the attribute. Encryption enhances security by not storing any plain text values in the database. However, encrypted attributes cannot be queried.',
      ),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      key: type('string'),
      required: type('boolean').describe('Is attribute required?'),
      default: type('string').describe(
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
      ),
      'size?': type('number.integer').describe('Maximum size of the string attribute.'),
      'newKey?': type('string').describe('New attribute key.'),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      key: type('string').describe('Attribute Key.'),
      required: type('boolean').describe('Is attribute required?'),
      'default?': type('string').describe(
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
      ),
      'array?': type('boolean').describe('Is attribute an array?'),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      key: type('string'),
      required: type('boolean').describe('Is attribute required?'),
      default: type('string').describe(
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
      ),
      'newKey?': type('string').describe('New attribute key.'),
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
  .input(type({ databaseId: type('string'), collectionId: type('string'), key: type('string') }))
  .output(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(type(AttributeBooleanSchema).or(AttributeIntegerSchema)).or(
                    AttributeFloatSchema,
                  ),
                ).or(AttributeEmailSchema),
              ).or(AttributeEnumSchema),
            ).or(AttributeUrlSchema),
          ).or(AttributeIpSchema),
        ).or(AttributeDatetimeSchema),
      ).or(AttributeRelationshipSchema),
    ).or(AttributeStringSchema),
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
  .input(type({ databaseId: type('string'), collectionId: type('string'), key: type('string') }))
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      key: type('string'),
      'onDelete?': type("'cascade' | 'restrict' | 'setNull'").describe('Constraints option'),
      'newKey?': type('string').describe('New attribute key.'),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      'documentId?': type('string').describe(
        "Document ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      'data?': type({}).describe('Document data as JSON object.'),
      'permissions?': type('string[]').describe(
        'An array of permissions strings. By default, only the current user is granted all permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
      'documents?': type(type({})).array().describe('Array of documents data as JSON objects.'),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      documents: type(type({}))
        .array()
        .describe('Array of document data as JSON objects. May contain partial documents.'),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      'queries?': type('string[]').describe(
        'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
      ),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      'data?': type({}).describe(
        'Document data as JSON object. Include only attribute and value pairs to be updated.',
      ),
      'queries?': type('string[]').describe(
        'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
      ),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      documentId: type('string'),
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      documentId: type('string'),
      data: type({}).describe(
        'Document data as JSON object. Include all required attributes of the document to be created or updated.',
      ),
      'permissions?': type('string[]').describe(
        'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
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
  .input(
    type({ databaseId: type('string'), collectionId: type('string'), documentId: type('string') }),
  )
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      documentId: type('string'),
      'data?': type({}).describe(
        'Document data as JSON object. Include only attribute and value pairs to be updated.',
      ),
      'permissions?': type('string[]').describe(
        'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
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
      type({
        databaseId: type('string'),
        collectionId: type('string'),
        documentId: type('string'),
        attribute: type('string'),
        'value?': type('number').describe(
          'Value to decrement the attribute by. The value must be a number.',
        ),
        'min?': type('number').describe(
          'Minimum value for the attribute. If the current value is lesser than this value, an exception will be thrown.',
        ),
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
      type({
        databaseId: type('string'),
        collectionId: type('string'),
        documentId: type('string'),
        attribute: type('string'),
        'value?': type('number').describe(
          'Value to increment the attribute by. The value must be a number.',
        ),
        'max?': type('number').describe(
          'Maximum value for the attribute. If the current value is greater than this value, an error will be thrown.',
        ),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      databaseId: type('string'),
      collectionId: type('string'),
      key: type('string').describe('Index Key.'),
      type: type("'key' | 'fulltext' | 'unique'").describe('Index type.'),
      attributes: type('string[]').describe(
        'Array of attributes to index. Maximum of 100 attributes are allowed, each 32 characters long.',
      ),
      'orders?': type('string[]').describe(
        'Array of index orders. Maximum of 100 orders are allowed.',
      ),
      'lengths?': type('number.integer[]').describe('Length of index. Maximum of 100'),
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
  .input(type({ databaseId: type('string'), collectionId: type('string'), key: type('string') }))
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
  .input(type({ databaseId: type('string'), collectionId: type('string'), key: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
