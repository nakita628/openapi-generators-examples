import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DocumentResponseSchema,
  GetversionSchema,
  ListversionSchema,
  PropertiesSchema,
  UsingFieldsAllSchema,
} from '../components'

export const postApiDataentitiesAddressDocuments = os
  .route({
    method: 'POST',
    path: '/api/dataentities/Address/documents',
    tags: ['Addresses'],
    summary: 'Create new customer address',
    description:
      'Creates new customer address. \r\n\r\n> You can use this request to create customer addresses according to any `AD` schema. Because of this, you are not restricted to using the fields exemplified below in your requests. But you should be aware of the fields allowed or required for the schemas you are using. Learn more about how to use [Master Data v2 schemas](https://developers.vtex.com/vtex-rest-api/docs/master-data-schema-lifecycle).',
  })
  .input(
    type({
      '_schema?': type('string'),
      'addressName?': type('string | null').describe('Address name.'),
      'addressType?': type('string | null').describe(
        'Type of address. For example, `Residential` or `Pickup`, among others.',
      ),
      'city?': type('string | null').describe('City of the shipping address.'),
      'complement?': type('string | null').describe(
        'Complement to the shipping address in case it applies.',
      ),
      'country?': type('string | null').describe(
        'Three letter ISO code of the country of the shipping address.',
      ),
      'neighborhood?': type('string | null').describe('Neighborhood of the address.'),
      'number?': type('string | null').describe(
        'Number of the building, house or apartment in the shipping address.',
      ),
      'postalCode?': type('string | null').describe('Postal Code.'),
      'receiverName?': type('string | null').describe(
        'Name of the person who is going to receive the order.',
      ),
      'reference?': type('string | null').describe(
        'Complement that might help locate the shipping address more precisely in case of delivery.',
      ),
      'state?': type('string | null').describe('State of the shipping address.'),
      'street?': type('string | null').describe('Street of the address.'),
      'userId?': type('string | null').describe('ID of the customer to whom the address belongs.'),
    }),
  )
  .output(DocumentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiDataentitiesAddressDocumentsId = os
  .route({
    method: 'DELETE',
    path: '/api/dataentities/Address/documents/{id}',
    tags: ['Addresses'],
    summary: 'Delete customer address',
    description: 'Deletes a customer address.',
  })
  .input(type({ id: type('string') }))
  .output(DocumentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiDataentitiesAddressDocumentsId = os
  .route({
    method: 'PATCH',
    path: '/api/dataentities/Address/documents/{id}',
    tags: ['Addresses'],
    summary: 'Update customer address',
    description:
      'Partially updates a customer address.\r\n\r\n> You can use this request to update customer addresses according to any `AD` schema. Because of this, you are not restricted to using the fields exemplified below in your requests. But you should be aware of the fields allowed or required for the schemas you are using. Learn more about how to use [Master Data v2 schemas](https://developers.vtex.com/vtex-rest-api/docs/master-data-schema-lifecycle).',
  })
  .input(
    type({
      id: type('string'),
      '_schema?': type('string'),
      'addressName?': type('string | null').describe('Address name.'),
      'addressType?': type('string | null').describe(
        'Type of address. For example, `Residential` or `Pickup`, among others.',
      ),
      'city?': type('string | null').describe('City of the shipping address.'),
      'complement?': type('string | null').describe(
        'Complement to the shipping address in case it applies.',
      ),
      'country?': type('string | null').describe(
        'Three letter ISO code of the country of the shipping address.',
      ),
      'neighborhood?': type('string | null').describe('Neighborhood of the address.'),
      'number?': type('string | null').describe(
        'Number of the building, house or apartment in the shipping address.',
      ),
      'postalCode?': type('string | null').describe('Postal Code.'),
      'receiverName?': type('string | null').describe(
        'Name of the person who is going to receive the order.',
      ),
      'reference?': type('string | null').describe(
        'Complement that might help locate the shipping address more precisely in case of delivery.',
      ),
      'state?': type('string | null').describe('State of the shipping address.'),
      'street?': type('string | null').describe('Street of the address.'),
      'userId?': type('string | null').describe('ID of the customer to whom the address belongs.'),
    }),
  )
  .output(DocumentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiDataentitiesClientDocuments = os
  .route({
    method: 'POST',
    path: '/api/dataentities/Client/documents',
    tags: ['Customer profiles'],
    summary: 'Create new customer profile',
    description:
      'Creates new customer profile.\r\n\r\n> You can use this request to create customer profiles according to any `CL` schema. Because of this, you are not restricted to using the fields exemplified below in your requests. But you should be aware of the fields allowed or required for the schemas you are using. Learn more about how to use [Master Data v2 schemas](https://developers.vtex.com/vtex-rest-api/docs/master-data-schema-lifecycle).',
  })
  .input(
    type({
      '_schema?': type('string'),
      'document?': type('string | null').describe('Client document.'),
      'documentType?': type('string | null').describe('Client document type.'),
      'email?': type('string | null').describe('Client email address.'),
      'firstName?': type('string | null').describe('Client first name.'),
      'isCorporate?': type('boolean | null').describe('Indicates whether client is corporate.'),
      'isNewsletterOptIn?': type('boolean | null').describe(
        'Indicates whether client otped to receive the store newsletter.',
      ),
      'lastName?': type('string | null').describe('Client last name.'),
      'localeDefault?': type('string | null').describe(
        'Default locale, used to set store language and currency, for example.',
      ),
      'phone?': type('string | null').describe('Client telephone number.'),
    }),
  )
  .output(DocumentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiDataentitiesClientDocumentsId = os
  .route({
    method: 'DELETE',
    path: '/api/dataentities/Client/documents/{id}',
    tags: ['Customer profiles'],
    summary: 'Delete customer profile',
    description: 'Deletes a customer profile.',
  })
  .input(type({ id: type('string') }))
  .output(DocumentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiDataentitiesClientDocumentsId = os
  .route({
    method: 'PATCH',
    path: '/api/dataentities/Client/documents/{id}',
    tags: ['Customer profiles'],
    summary: 'Update customer profile',
    description:
      'Partially updates a customer profile.\r\n\r\n> You can use this request to update customer profiles according to any `CL` schema. Because of this, you are not restricted to using the fields exemplified below in your requests. But you should be aware of the fields allowed or required for the schemas you are using. Learn more about how to use [Master Data v2 schemas](https://developers.vtex.com/vtex-rest-api/docs/master-data-schema-lifecycle).',
  })
  .input(
    type({
      id: type('string'),
      '_schema?': type('string'),
      'document?': type('string | null').describe('Client document.'),
      'documentType?': type('string | null').describe('Client document type.'),
      'email?': type('string | null').describe('Client email address.'),
      'firstName?': type('string | null').describe('Client first name.'),
      'isCorporate?': type('boolean | null').describe('Indicates whether client is corporate.'),
      'isNewsletterOptIn?': type('boolean | null').describe(
        'Indicates whether client otped to receive the store newsletter.',
      ),
      'lastName?': type('string | null').describe('Client last name.'),
      'localeDefault?': type('string | null').describe(
        'Default locale, used to set store language and currency, for example.',
      ),
      'phone?': type('string | null').describe('Client telephone number.'),
    }),
  )
  .output(DocumentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiDataentitiesDataEntityNameDocuments = os
  .route({
    method: 'POST',
    path: '/api/dataentities/{dataEntityName}/documents',
    tags: ['Documents'],
    summary: 'Create new document',
    description:
      'This request allows you to create a new document corresponding to a given data entity. For example, you can create a new customer profile or address.\r\n\r\n> You can use this request to create documents for any given data entity. Because of this, you are not restricted to using the fields exemplified below in your requests. But you should be aware of the fields allowed or required for each document you wish to create.\r\n\r\n## Example use cases\r\n\r\n### Client profile\r\n\r\nIn order to create a new customer profile, choose the `CL` data entity and send a request similar to this:\r\n\r\nPOST\r\n```\r\nhttps://examplestore.vtexcommercestable.com.br/api/dataentities/Client/documents\r\n```\r\n\r\nRequest body\r\n```json\r\n{\r\n    "email": "clark.kent@examplemail.com",\r\n    "firstName": "Clark",\r\n    "lastName": "Kent",\r\n    "phone": "+12025550195",\r\n    "documentType": "CPF",\r\n    "document": "12345678900"\r\n    "isCorporate": false,\r\n    "isNewsletterOptIn": false,\r\n    "localeDefault": "en-US"\r\n }\r\n```\r\n\r\n### Client address\r\n\r\nFor a new address, the data entity is `AD` and the request would look like this:\r\n\r\nPOST\r\n```\r\nhttps://examplestore.vtexcommercestable.com.br/api/dataentities/Address/documents\r\n```\r\n\r\nRequest body\r\n```json\r\n{\r\n    "addressName": "My House",\r\n    "addressType": "residential",\r\n    "city": "Metropolis",\r\n    "complement": "",\r\n    "country": "USA",\r\n    "postalCode": "11375",\r\n    "receiverName": "Clark Kent",\r\n    "reference": null,\r\n    "state": "MP",\r\n    "street": "Baker Street",\r\n    "neighborhood": "Upper east side",\r\n    "number": "21",\r\n    "userId": "7e03m794-a33a-11e9-84rt6-0adfa64s5a8e"\r\n}\r\n```',
  })
  .input(type({ dataEntityName: type('string'), '_schema?': type('string') }))
  .output(DocumentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiDataentitiesDataEntityNameDocuments = os
  .route({
    method: 'PATCH',
    path: '/api/dataentities/{dataEntityName}/documents',
    tags: ['Documents'],
    summary: 'Create partial document',
    description:
      'This request allows you to partially update a document corresponding to a given data entity.\r\n\r\n> You can use this request to create documents for any given data entity. Because of this, you are not restricted to using the fields exemplified below in your requests. But you should be aware of the fields allowed or required for each document you wish to update.\r\n\r\n## Example use cases\r\n\r\n### Client profile\r\n\r\nIn order to create a customer profile\'s `phone` and `isNewsletterOptIn` fields, choose the `CL` data entity and send a request similar to this:\r\n\r\nPATCH\r\n```\r\nhttps://examplestore.vtexcommercestable.com.br/api/dataentities/Client/documents\r\n```\r\n\r\nRequest body\r\n```json\r\n{\r\n    "phone": "+12025550195",\r\n    "isNewsletterOptIn": false\r\n }\r\n```\r\n\r\n### Client address\r\n\r\nIn order to update the `receiverName` of an existing address, the data entity is `AD` and the request would look like this:\r\n\r\nPATCH\r\n```\r\nhttps://examplestore.vtexcommercestable.com.br/api/dataentities/Address/documents\r\n```\r\n\r\nRequest body\r\n```json\r\n{\r\n    "receiverName": "Lois Lane"\r\n}\r\n```',
  })
  .input(type({ dataEntityName: type('string'), '_schema?': type('string') }))
  .output(DocumentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDataentitiesDataEntityNameDocumentsId = os
  .route({
    method: 'GET',
    path: '/api/dataentities/{dataEntityName}/documents/{id}',
    tags: ['Documents'],
    summary: 'Get document',
    description:
      'Gets document by ID.\n\r\n\r> Assign the `_fields` parameter in the query string to retrieve the desired fields. If you want to return all the fields use `_fields=_all`.',
    successDescription: 'Sucessful response',
  })
  .input(type({ dataEntityName: type('string'), id: type('string') }))
  .output(UsingFieldsAllSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiDataentitiesDataEntityNameDocumentsId = os
  .route({
    method: 'PUT',
    path: '/api/dataentities/{dataEntityName}/documents/{id}',
    tags: ['Documents'],
    summary: 'Update entire document',
    description:
      'Update an existing document corresponding to a given data entity. For example, you can update a customer profile or address.\r\n\r\n> You can use this request to update documents in any given data entity. Because of this, you are not restricted to using the fields exemplified below in your requests. But you should be aware of the fields allowed or required for each document you wish to update.\r\n\r\n## Example use cases\r\n\r\n### Client profile\r\n\r\nIn order to update an existing customer profile, choose the `CL` data entity and send a request similar to this:\r\n\r\nPUT\r\n```\r\nhttps://examplestore.vtexcommercestable.com.br/api/dataentities/Client/documents/123456789abc\r\n```\r\n\r\nRequest body\r\n```json\r\n{\r\n    "email": "clark.kent@examplemail.com",\r\n    "firstName": "Clark",\r\n    "lastName": "Kent",\r\n    "phone": "+12025550195",\r\n    "documentType": "CPF",\r\n    "document": "12345678900"\r\n    "isCorporate": false,\r\n    "isNewsletterOptIn": false,\r\n    "localeDefault": "en-US"\r\n }\r\n```\r\n\r\n### Client address\r\n\r\nTo update an address, the data entity is `AD` and the request would look like this:\r\n\r\nPUT\r\n```\r\nhttps://examplestore.vtexcommercestable.com.br/api/dataentities/Address/documents/123456789abc\r\n```\r\n\r\nRequest body\r\n```json\r\n{\r\n    "addressName": "My House",\r\n    "addressType": "residential",\r\n    "city": "Metropolis",\r\n    "complement": "",\r\n    "country": "USA",\r\n    "postalCode": "11375",\r\n    "receiverName": "Clark Kent",\r\n    "reference": null,\r\n    "state": "MP",\r\n    "street": "Baker Street",\r\n    "neighborhood": "Upper east side",\r\n    "number": "21",\r\n    "userId": "7e03m794-a33a-11e9-84rt6-0adfa64s5a8e"\r\n}\r\n```',
  })
  .input(
    type({
      dataEntityName: type('string'),
      id: type('string'),
      '_where?': type('string'),
      '_schema?': type('string'),
    }),
  )
  .output(DocumentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiDataentitiesDataEntityNameDocumentsId = os
  .route({
    method: 'DELETE',
    path: '/api/dataentities/{dataEntityName}/documents/{id}',
    tags: ['Documents'],
    summary: 'Delete document',
    description: 'It allows to delete a document.',
  })
  .input(type({ dataEntityName: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiDataentitiesDataEntityNameDocumentsId = os
  .route({
    method: 'PATCH',
    path: '/api/dataentities/{dataEntityName}/documents/{id}',
    tags: ['Documents'],
    summary: 'Update partial document',
    description:
      'This request allows you to partially update a document corresponding to a given data entity. For example, you can update some fields of a customer profile or address.\r\n\r\n> You can use this request to update documents for any given data entity. Because of this, you are not restricted to using the fields exemplified below in your requests. But you should be aware of the fields allowed or required for each document you wish to update.\r\n\r\n## Example use cases\r\n\r\n### Client profile\r\n\r\nIn order to update a customer profile\'s `phone` and `isNewsletterOptIn` fields, choose the `CL` data entity and send a request similar to this:\r\n\r\nPATCH\r\n```\r\nhttps://examplestore.vtexcommercestable.com.br/api/dataentities/Client/documents/123456789abc\r\n```\r\n\r\nRequest body\r\n```json\r\n{\r\n    "phone": "+12025550195",\r\n    "isNewsletterOptIn": false\r\n }\r\n```\r\n\r\n### Client address\r\n\r\nIn order to update the `receiverName` of an existing address, the data entity is `AD` and the request would look like this:\r\n\r\nPATCH\r\n```\r\nhttps://examplestore.vtexcommercestable.com.br/api/dataentities/Address/documents/123456789abc\r\n```\r\n\r\nRequest body\r\n```json\r\n{\r\n    "receiverName": "Lois Lane"\r\n}\r\n```',
  })
  .input(
    type({
      dataEntityName: type('string'),
      id: type('string'),
      '_where?': type('string'),
      '_schema?': type('string'),
    }),
  )
  .output(DocumentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiDataentitiesDataEntityNameDocumentsIdClusters = os
  .route({
    method: 'POST',
    path: '/api/dataentities/{dataEntityName}/documents/{id}/clusters',
    tags: ['Clusters'],
    summary: 'Validate document by clusters',
    description:
      'Check if a document is present in one or more clusters (specific set of field values).\r\n\r\n> There is a limit of five rules per request.',
  })
  .input(type({ dataEntityName: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDataentitiesDataEntityNameDocumentsIdVersions = os
  .route({
    method: 'GET',
    path: '/api/dataentities/{dataEntityName}/documents/{id}/versions',
    tags: ['Versions'],
    summary: 'List versions',
    description: 'Allows to list the versions of a document.',
  })
  .input(
    type({
      dataEntityName: type('string'),
      id: type('string'),
      'load?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string'),
    }),
  )
  .output(type(ListversionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDataentitiesDataEntityNameDocumentsIdVersionsVersionId = os
  .route({
    method: 'GET',
    path: '/api/dataentities/{dataEntityName}/documents/{id}/versions/{versionId}',
    tags: ['Versions'],
    summary: 'Get version',
    description: 'Returns the version of a document.',
  })
  .input(type({ dataEntityName: type('string'), id: type('string'), versionId: type('string') }))
  .output(GetversionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiDataentitiesDataEntityNameDocumentsIdVersionsVersionId = os
  .route({
    method: 'PUT',
    path: '/api/dataentities/{dataEntityName}/documents/{id}/versions/{versionId}',
    tags: ['Versions'],
    summary: 'Put version',
    description: 'Updates document with version values.',
  })
  .input(type({ dataEntityName: type('string'), id: type('string'), versionId: type('string') }))
  .output(DocumentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDataentitiesDataEntityNameIndices = os
  .route({
    method: 'GET',
    path: '/api/dataentities/{dataEntityName}/indices',
    tags: ['Indices'],
    summary: 'Get indices',
    description: 'Returns the list of indices by data entity.',
  })
  .input(type({ dataEntityName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiDataentitiesDataEntityNameIndices = os
  .route({
    method: 'PUT',
    path: '/api/dataentities/{dataEntityName}/indices',
    tags: ['Indices'],
    summary: 'Put indices',
    description: 'Create an index.',
  })
  .input(
    type({
      dataEntityName: type('string'),
      fields: type('string').describe('Comma-separted fields of the index'),
      multiple: type('boolean').describe(
        'Determines whether the values need to be unique. If false, values must be unique.',
      ),
      name: type('string').describe('Name to identify the index'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDataentitiesDataEntityNameIndicesIndexName = os
  .route({
    method: 'GET',
    path: '/api/dataentities/{dataEntityName}/indices/{index_name}',
    tags: ['Indices'],
    summary: 'Get index by name',
    description: 'Returns an index.',
  })
  .input(type({ dataEntityName: type('string'), index_name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiDataentitiesDataEntityNameIndicesIndexName = os
  .route({
    method: 'DELETE',
    path: '/api/dataentities/{dataEntityName}/indices/{index_name}',
    tags: ['Indices'],
    summary: 'Delete index by name',
    description: 'Delete an index.',
  })
  .input(type({ dataEntityName: type('string'), index_name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDataentitiesDataEntityNameSchemas = os
  .route({
    method: 'GET',
    path: '/api/dataentities/{dataEntityName}/schemas',
    tags: ['Schemas'],
    summary: 'Get schemas',
    description: 'Return the schemas saved.',
  })
  .input(type({ dataEntityName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDataentitiesDataEntityNameSchemasSchemaName = os
  .route({
    method: 'GET',
    path: '/api/dataentities/{dataEntityName}/schemas/{schemaName}',
    tags: ['Schemas'],
    summary: 'Get schema by name',
    description: 'Returns an existing schema for a given data entity.',
  })
  .input(type({ dataEntityName: type('string'), schemaName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiDataentitiesDataEntityNameSchemasSchemaName = os
  .route({
    method: 'PUT',
    path: '/api/dataentities/{dataEntityName}/schemas/{schemaName}',
    tags: ['Schemas'],
    summary: 'Save schema by name',
    description:
      'Creates or edits a data entity schema. Learn more about [Master Data schemas](https://developers.vtex.com/vtex-rest-api/docs/master-data-schema-lifecycle)\r\n\r\n> Note that if you send a `schemaName` that does not exist for that data entity, this request will create it.\r\n\r\nThis request can also be used to [create or edit Master Data v2 triggers](https://developers.vtex.com/vtex-rest-api/docs/setting-up-triggers-in-master-data-v2).',
  })
  .input(
    type({
      dataEntityName: type('string'),
      schemaName: type('string'),
      properties: PropertiesSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiDataentitiesDataEntityNameSchemasSchemaName = os
  .route({
    method: 'DELETE',
    path: '/api/dataentities/{dataEntityName}/schemas/{schemaName}',
    tags: ['Schemas'],
    summary: 'Delete schema by name',
    description: 'Deletes an existing schema for a given data entity.',
    successStatus: 204,
  })
  .input(type({ dataEntityName: type('string'), schemaName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDataentitiesDataEntityNameScroll = os
  .route({
    method: 'GET',
    path: '/api/dataentities/{dataEntityName}/scroll',
    tags: ['Scroll'],
    summary: 'Scroll documents',
    description:
      "In the first request, the `X-VTEX-MD-TOKEN` token will be returned in the header. This token must be passed to the next request in the query string `_token` parameter. The token has a timeout of 10 minutes, which refreshes after each request.\r\n\r\nAfter the token is obtained it is no longer necessary to send the filter or document size per page parameters. You only need to resend the token until the document collection is empty.\n\r\n\r> Avoid sending too many requests with wildcards (`*`) in the search parameters or that use the `keyword` parameter. This may lead to this endpoint being temporarily blocked for your account. If this happens you will receive an error with status code `429`.\r\n\r\n## Request examples\r\n\r\nFirst request:\r\n```\r\n/dataentities/Client/scroll?isCluster=true&_size=250&_fields=email,firstName\r\n```\r\n\r\nRetrieve the token in the header `X-VTEX-MD-TOKEN` from the first request's response and use it to make the next requests.\r\n\r\nSubsequent requests:\r\n```\r\n/dataentities/Client/scroll?_token={tokenValueExample}\r\n```",
  })
  .input(
    type({
      dataEntityName: type('string'),
      '_token?': type('string'),
      '_fields?': type('string'),
      '_where?': type('string'),
      '_schema?': type('string'),
      '_keyword?': type('string'),
      '_sort?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDataentitiesDataEntityNameSearch = os
  .route({
    method: 'GET',
    path: '/api/dataentities/{dataEntityName}/search',
    tags: ['Search'],
    summary: 'Search documents',
    description:
      "Retrieves documents' information, while choosing which fields will be returned and filtering documents by specific fields.\r\n\r\n> The response header `REST-Content-Range` indicates the total amount of results for that specific search. For example, it may return `resources 0-100/136108`, which indicates it has returned results from 0 to 100 of a total 136108.\r\n\r\nBelow you can see some query examples and learn more about each query parameter.\n\r\n\r> Avoid sending too many requests with wildcards (`*`) in the search parameters or that use the `keyword` parameter. This may lead to this endpoint being temporarily blocked for your account. If this happens you will receive an error with status code `503`.\r\n\r\n## Query examples\r\n\r\n### Simple filter\r\n\r\n```\r\n/dataentities/Client/search?email=my@email.com\r\n```\r\n\r\n### Complex filter\r\n\r\n```\r\n/dataentities/Client/search?_where=(firstName=Jon OR lastName=Smith) OR (createdIn between 2001-01-01 AND 2016-01-01)\r\n```\r\n\r\n### Date Range\r\n\r\n```\r\n/dataentities/Client/search?_where=createdIn between 2001-01-01 AND 2016-01-01\r\n```\r\n\r\n### Range numeric fields\r\n\r\n```\r\n/dataentities/Client/search?_where=age between 18 AND 25\r\n```\r\n\r\n### Partial filter\r\n\r\n```\r\n/dataentities/Client/search?firstName=*Maria*\r\n```\r\n\r\n### Filter for null values\r\n\r\n```\r\n/dataentities/Client/search?_where=firstName is null\r\n```\r\n\r\n### Filter for non-null values\r\n\r\n```\r\n/dataentities/Client/search?_where=firstName is not null\r\n```\r\n\r\n### Filter for difference\r\n```\r\n/dataentities/Client/search?_where=firstName<>maria\r\n```\r\n\r\n### Filter greater than or less than\r\n```\r\n/dataentities/Client/search?_where=number>5\r\n/dataentities/Client/search?_where=date<2001-01-01\r\n```",
  })
  .input(
    type({
      dataEntityName: type('string'),
      '_fields?': type('string'),
      '_where?': type('string'),
      '_schema?': type('string'),
      '_keyword?': type('string'),
      '_sort?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
