import { os } from '@orpc/server'
import { type } from 'arktype'

export const getApis = os
  .route({
    method: 'GET',
    path: '/apis',
    tags: ['API'],
    summary: 'Get all APIs',
    description:
      'This call fetches all the APIs present in the specified workspace\n\nResponse contains an array named `apis` which would contain all the details of APIs present in the workspace.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
  })
  .input(
    type({
      'workspace?': type('string'),
      'since?': type('string'),
      'until?': type('string'),
      'createdBy?': type('string'),
      'updatedBy?': type('string'),
      'isPublic?': type('string'),
      'name?': type('string'),
      'summary?': type('string'),
      'description?': type('string'),
      'sort?': type('string'),
      'direction?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApis = os
  .route({
    method: 'POST',
    path: '/apis',
    tags: ['API'],
    summary: 'Create API',
    description:
      'This call creates a new API with a default API Version.  \n\nRequest body should contain an `api` object which should atleast have a property `name`.\n\nResponse contains an `api` object with all the details related to the created API, namely, `id`, `name`, `summary`, `description`, etc. \n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Create API',
  })
  .input(
    type({
      'workspace?': type('string'),
      'api?': type({ 'description?': 'string', 'name?': 'string', 'summary?': 'string' }),
    }),
  )
  .output(
    type({
      'api?': type({
        'createdAt?': 'string',
        'createdBy?': 'string',
        'description?': 'string',
        'id?': 'string',
        'name?': 'string',
        'summary?': 'string',
        'updatedAt?': 'string',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisApiId = os
  .route({
    method: 'GET',
    path: '/apis/{apiId}',
    tags: ['API'],
    summary: 'Single API',
    description:
      'This call fetches a single API having the specified id.\n\nResponse contains an `api` object with all the details related to the queried API, namely, `id`, `name`, `summary`, `description` etc. \n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Get single API',
  })
  .input(type({ apiId: type('string') }))
  .output(
    type({
      'api?': type({
        'createdAt?': 'string',
        'createdBy?': 'string',
        'description?': 'string',
        'id?': 'string',
        'name?': 'string',
        'summary?': 'string',
        'updatedAt?': 'string',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisApiId = os
  .route({
    method: 'PUT',
    path: '/apis/{apiId}',
    tags: ['API'],
    summary: 'Update an API',
    description:
      'This call updates an existing API .  \n\nRequest body should contain an `api` object which should have the fields to be updated. Only `name`, `summary` and `description` fields can be edited for an API.\n\nResponse contains an `api` object with all the details related to the created API, namely, `id`, `name`, `summary`, `description` etc. \n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Update an API',
  })
  .input(
    type({ apiId: type('string'), 'api?': type({ 'description?': 'string', 'name?': 'string' }) }),
  )
  .output(
    type({
      'api?': type({
        'createdAt?': 'string',
        'createdBy?': 'string',
        'description?': 'string',
        'id?': 'string',
        'name?': 'string',
        'summary?': 'string',
        'updatedAt?': 'string',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisApiId = os
  .route({
    method: 'DELETE',
    path: '/apis/{apiId}',
    tags: ['API'],
    summary: 'Delete an API',
    description:
      'This call deletes an existing API having the specified id.  \n\nResponse contains an `api` object with `id` of the API which was deleted.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Delete an API',
  })
  .input(type({ apiId: type('string') }))
  .output(type({ 'api?': type({ 'id?': 'string' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisApiIdVersions = os
  .route({
    method: 'GET',
    path: '/apis/{apiId}/versions',
    tags: ['API', 'API Version'],
    summary: 'Get All API Versions',
    description:
      'This call fetches details about the all the API Versions in the specified API.\n\nThe response will contain an array `versions` object which would be a list of all the API Version along with their details.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Get All API versions',
  })
  .input(type({ apiId: type('string') }))
  .output(
    type({
      'versions?': type(
        type({
          'createdAt?': 'string',
          'createdBy?': 'string',
          'description?': 'string',
          'id?': 'string',
          'name?': 'string',
          'summary?': 'string',
          'updatedAt?': 'string',
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisApiIdVersions = os
  .route({
    method: 'POST',
    path: '/apis/{apiId}/versions',
    tags: ['API', 'API Version'],
    summary: 'Create API Version',
    description:
      'This call creates a new API version in the specified API.  \n\nRequest body should contain a `version` object which should have fields:\n\n<table>\n<tr>\n\t<td>name</td>\n\t<td>Required. Name of the API Version</td>\n</tr>\n<tr>\n\t<td>source</td>\n\t<td>\n\t\tIf specified, it will copy the contents of the specified api version to create a new api verison.\n\t\t<table>\n\t\t\t<tr>\n\t\t\t\t<td>id</td>\n\t\t\t\t<td>Required. Id of the apiversion from where the details are to be copied</td>\n\t\t\t</tr>\n\t\t\t<tr>\n\t\t\t\t<td>schema</td>\n\t\t\t\t<td>Boolean. If true then copies the schema from the specified api version</td>\n\t\t\t</tr>\n\t\t\t<tr>\n\t\t\t\t<td>relations</td>\n\t\t\t\t<td>Object. {"&lt;relationType&gt;": true/false}.  \n\t\t\t\t\tAllowed relation types are `mock`, `monitor`, `documentation`, `contracttest`, `integrationtest`, `testsuite`, `environment`\n\t\t\t\tRelation types which should be copied over to the new api verison</td>\n\t\t\t</tr>\n\t\t</table>\n\t</td>\n</tr>\n</table>\n\nResponse contains a `version` object with all the details related to the created API Version, namely, `id`, `name`, `api`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Create API version',
  })
  .input(
    type({
      apiId: type('string'),
      'version?': type({
        'name?': 'string',
        'source?': type({
          'id?': 'string',
          'relations?': type({
            'documentation?': 'boolean',
            'mock?': 'boolean',
            'monitor?': 'boolean',
          }),
          'schema?': 'boolean',
        }),
      }),
    }),
  )
  .output(type({ 'version?': type({ 'api?': 'string', 'id?': 'string', 'name?': 'string' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisApiIdVersionsApiVersionId = os
  .route({
    method: 'GET',
    path: '/apis/{apiId}/versions/{apiVersionId}',
    tags: ['API', 'API Version'],
    summary: 'Get an API Version',
    description:
      'This call fetches details about the specified API Version.\n\nThe response will contain a `version` object which would contain all the details of the API Version.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Get an API version',
  })
  .input(type({ apiId: type('string'), apiVersionId: type('string') }))
  .output(
    type({
      'version?': type({
        'api?': 'string',
        'createdAt?': 'string',
        'createdBy?': 'string',
        'id?': 'string',
        'name?': 'string',
        'schema?': 'string[]',
        'updatedAt?': 'string',
        'updatedBy?': 'string',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisApiIdVersionsApiVersionId = os
  .route({
    method: 'PUT',
    path: '/apis/{apiId}/versions/{apiVersionId}',
    tags: ['API', 'API Version'],
    summary: 'Update an API Version',
    description:
      'This call updates an existing API Version.  \n\nRequest body should contain a `version` object with the fields which need to be updated. Only field which can be updated is `name`.\n\nResponse contains a `version` object with all the details related to the created API Version, namely, `id`, `name`, `api` etc.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Update an API version',
  })
  .input(
    type({
      apiId: type('string'),
      apiVersionId: type('string'),
      'version?': type({ 'name?': 'string' }),
    }),
  )
  .output(
    type({
      'version?': type({
        'api?': 'string',
        'createdAt?': 'string',
        'createdBy?': 'string',
        'id?': 'string',
        'name?': 'string',
        'updatedAt?': 'string',
        'updatedBy?': 'string',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisApiIdVersionsApiVersionId = os
  .route({
    method: 'DELETE',
    path: '/apis/{apiId}/versions/{apiVersionId}',
    tags: ['API', 'API Version'],
    summary: 'Delete an API Version',
    description:
      'This call deletes an existing API Version having the specified id.  \n\nResponse contains an `version` object with `id` of the API Version which was deleted.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Delete an API version',
  })
  .input(type({ apiId: type('string'), apiVersionId: type('string') }))
  .output(type({ 'version?': type({ 'id?': 'string' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisApiIdVersionsApiVersionIdContracttest = os
  .route({
    method: 'GET',
    path: '/apis/{apiId}/versions/{apiVersionId}/contracttest',
    tags: ['API', 'Relations'],
    summary: 'Get contract test relations',
    description:
      'This call fetches all the relations by type which are linked to the specified API version along with their details.\n\nThe response will contain an array with key `{{relationType}}`. Each of the item will consist of all the details related each of the relation.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Get contract test relations',
  })
  .input(type({ apiId: type('string'), apiVersionId: type('string') }))
  .output(
    type({
      'contracttest?': type(
        type({
          'collectionId?': 'string',
          'id?': 'string',
          'name?': 'string',
          'updatedAt?': 'string',
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisApiIdVersionsApiVersionIdDocumentation = os
  .route({
    method: 'GET',
    path: '/apis/{apiId}/versions/{apiVersionId}/documentation',
    tags: ['API', 'Relations'],
    summary: 'Get  documentation relations',
    description:
      'This call fetches all the relations by type which are linked to the specified API version along with their details.\n\nThe response will contain an array with key `{{relationType}}`. Each of the item will consist of all the details related each of the relation.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Get documentation relations',
  })
  .input(type({ apiId: type('string'), apiVersionId: type('string') }))
  .output(
    type({
      'documentation?': type(
        type({
          'collectionId?': 'string',
          'id?': 'string',
          'name?': 'string',
          'updatedAt?': 'string',
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisApiIdVersionsApiVersionIdEnvironment = os
  .route({
    method: 'GET',
    path: '/apis/{apiId}/versions/{apiVersionId}/environment',
    tags: ['API', 'Relations'],
    summary: 'Get environment relations',
    description:
      'This call fetches all the relations by type which are linked to the specified API version along with their details.\n\nThe response will contain an array with key `{{relationType}}`. Each of the item will consist of all the details related each of the relation.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Get environment relations',
  })
  .input(type({ apiId: type('string'), apiVersionId: type('string') }))
  .output(
    type({
      'environment?': type(
        type({ 'id?': 'string', 'name?': 'string', 'updatedAt?': 'string' }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisApiIdVersionsApiVersionIdIntegrationtest = os
  .route({
    method: 'GET',
    path: '/apis/{apiId}/versions/{apiVersionId}/integrationtest',
    tags: ['API', 'Relations'],
    summary: 'Get integration test relations',
    description:
      'This call fetches all the relations by type which are linked to the specified API version along with their details.\n\nThe response will contain an array with key `{{relationType}}`. Each of the item will consist of all the details related each of the relation.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Get integration test relations',
  })
  .input(type({ apiId: type('string'), apiVersionId: type('string') }))
  .output(
    type({
      'integrationtest?': type(
        type({
          'collectionId?': 'string',
          'id?': 'string',
          'name?': 'string',
          'updatedAt?': 'string',
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisApiIdVersionsApiVersionIdMonitor = os
  .route({
    method: 'GET',
    path: '/apis/{apiId}/versions/{apiVersionId}/monitor',
    tags: ['API', 'Relations'],
    summary: 'Get monitor relations',
    description:
      'This call fetches all the relations by type which are linked to the specified API version along with their details.\n\nThe response will contain an array with key `{{relationType}}`. Each of the item will consist of all the details related each of the relation.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Get monitor relations',
  })
  .input(type({ apiId: type('string'), apiVersionId: type('string') }))
  .output(
    type({
      'monitor?': type(
        type({
          'id?': 'string',
          'monitorId?': 'string',
          'name?': 'string',
          'updatedAt?': 'string',
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisApiIdVersionsApiVersionIdRelations = os
  .route({
    method: 'GET',
    path: '/apis/{apiId}/versions/{apiVersionId}/relations',
    tags: ['API', 'Relations'],
    summary: 'Get linked relations',
    description:
      'This call fetches all the relations which are linked to the specified API version along with their details.\n\nThe response will contain a `relations` object which lists all the relation types which are linked to the API version. Each of the relation type will be an object which details the relations of this type. \n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Get linked relations for an API version',
  })
  .input(type({ apiId: type('string'), apiVersionId: type('string') }))
  .output(
    type({
      'relations?': type({
        'contracttest?': type({
          '2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2?': type({
            'id?': 'string',
            'name?': 'string',
            'updatedAt?': 'string',
          }),
        }),
        'integrationtest?': type({
          '521b0486-ab91-4d3a-9189-43c9380a0533?': type({
            'id?': 'string',
            'name?': 'string',
            'updatedAt?': 'string',
          }),
          'a236b715-e682-460b-97b6-c1db24f7612e?': type({
            'id?': 'string',
            'name?': 'string',
            'updatedAt?': 'string',
          }),
        }),
        'mock?': type({
          '4ccd755f-2c80-481b-a262-49b55e12f5e1?': type({
            'id?': 'string',
            'name?': 'string',
            'updatedAt?': 'string',
            'url?': 'string',
          }),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisApiIdVersionsApiVersionIdRelations = os
  .route({
    method: 'POST',
    path: '/apis/{apiId}/versions/{apiVersionId}/relations',
    tags: ['API', 'Relations'],
    summary: 'Create relations',
    description:
      'This call allows you to add existing Postman entities as new relations to an API. The request body should contain the relations to be created along with an array of entity IDs. \n\n<table>\n  <tr>\n    <th>Relation</th>\n    <th>Entity ID type</th>\n  <tr>\n  <tr>\n    <td>contracttest</td>\n    <td>Collection UIDs</td>\n  </tr>\n  <tr>\n    <td>integrationtest</td>\n    <td>Collection UIDs</td>\n  </tr>\n  <tr>\n    <td>documentation</td>\n    <td>Collection UIDs</td>\n  </tr>\n  <tr>\n    <td>testsuite</td>\n    <td>Collection UIDs</td>\n  </tr>\n  <tr>\n    <td>environment</td>\n    <td>Environment UIDs</td>\n  </tr>\n  <tr>\n    <td>mock</td>\n    <td>Mock IDs</td>\n  </tr>\n  <tr>\n    <td>monitor</td>\n    <td>Monitor IDs</td>\n  </tr>\n</table>\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Create multiple relations from existing collections',
  })
  .input(
    type({
      apiId: type('string'),
      apiVersionId: type('string'),
      'contracttest?': type('string[]'),
      'documentation?': type('string[]'),
      'mock?': type('string[]'),
      'testsuite?': type('string[]'),
    }),
  )
  .output(
    type({ 'contracttest?': 'string[]', 'documentation?': 'string[]', 'testsuite?': 'string[]' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisApiIdVersionsApiVersionIdSchemas = os
  .route({
    method: 'POST',
    path: '/apis/{apiId}/versions/{apiVersionId}/schemas',
    tags: ['API', 'Schema'],
    summary: 'Create Schema',
    description:
      'This call creates a new schema.\n\nRequest body should contain a `schema` object which should atleast have these properties with `string` values:\n\n- **`type`**: Allowed types are `openapi3`, `openapi2`, `openapi1`, `raml` and `graphql`.\n- **`language`** : Allowed languages are `json` and `yaml` for OpenAPI and RAML schema types. GraphQL schema type accepts only `graphql` language.\n- **`schema`**: Optional. If passed, must be the content of the schema as a `string`.\n\nResponse contains a `schema` object with all the details related to the created schema, namely, `id`, `language`, `type` etc. \n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Create schema',
  })
  .input(
    type({
      apiId: type('string'),
      apiVersionId: type('string'),
      'schema?': type({ 'language?': 'string', 'schema?': 'string', 'type?': 'string' }),
    }),
  )
  .output(
    type({
      'schema?': type({
        'apiVersion?': 'string',
        'createdAt?': 'string',
        'createdBy?': 'string',
        'id?': 'string',
        'language?': 'string',
        'type?': 'string',
        'updateBy?': 'string',
        'updatedAt?': 'string',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisApiIdVersionsApiVersionIdSchemasSchemaId = os
  .route({
    method: 'GET',
    path: '/apis/{apiId}/versions/{apiVersionId}/schemas/{schemaId}',
    tags: ['API', 'Schema'],
    summary: 'Get Schema',
    description:
      'This call fetches a single schema having the specified id.\n\nResponse contains a `schema` object with all the details related to the schema, namely, `id`, `language`, `type`, `schema` etc. \n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Get schema',
  })
  .input(type({ apiId: type('string'), apiVersionId: type('string'), schemaId: type('string') }))
  .output(
    type({
      'schema?': type({
        'apiVersion?': 'string',
        'createdAt?': 'string',
        'createdBy?': 'string',
        'id?': 'string',
        'language?': 'string',
        'type?': 'string',
        'updateBy?': 'string',
        'updatedAt?': 'string',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisApiIdVersionsApiVersionIdSchemasSchemaId = os
  .route({
    method: 'PUT',
    path: '/apis/{apiId}/versions/{apiVersionId}/schemas/{schemaId}',
    tags: ['API', 'Schema'],
    summary: 'Update Schema',
    description:
      'This call updates an existing schema.\n\nRequest body should contain a `schema` object which should atleast have these properties with `string` values:\n\n- **`type`**: Allowed types are `openapi3`, `openapi2`, `openapi1`, `raml` and `graphql`.\n- **`language`** : Allowed languages are `json` and `yaml` for OpenAPI and RAML schema types. GraphQL schema type accepts only `graphql` language.\n- **`schema`**: Optional. If passed, must be the content of the schema as a `string`.\n\nResponse contains a `schema` object with all the details related to the created schema, namely, `id`, `language`, `type` etc. \n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Update schema',
  })
  .input(
    type({
      apiId: type('string'),
      apiVersionId: type('string'),
      schemaId: type('string'),
      'schema?': type({ 'language?': 'string', 'schema?': 'string', 'type?': 'string' }),
    }),
  )
  .output(
    type({
      'schema?': type({
        'apiVersion?': 'string',
        'createdAt?': 'string',
        'createdBy?': 'string',
        'id?': 'string',
        'language?': 'string',
        'type?': 'string',
        'updateBy?': 'string',
        'updatedAt?': 'string',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisApiIdVersionsApiVersionIdSchemasSchemaIdCollections = os
  .route({
    method: 'POST',
    path: '/apis/{apiId}/versions/{apiVersionId}/schemas/{schemaId}/collections',
    tags: ['API', 'Schema'],
    summary: 'Create collection from schema',
    description:
      'This call creates a collection and links it to an API as one or multiple relations. \n\nRequest body requires two keys:\n- `name` - Name of the collection to be created.\n- `relations` - A list of relation(s) to be created.\n\nThe allowed relation types are `contracttest`, `integrationtest`, `testsuite`, and `documentation`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Create collection from schema',
  })
  .input(
    type({
      apiId: type('string'),
      apiVersionId: type('string'),
      schemaId: type('string'),
      'workspace?': type('string'),
      'name?': type('string'),
      'relations?': type(type({ 'type?': 'string' })).array(),
    }),
  )
  .output(
    type({
      'collection?': type({ 'id?': 'string', 'uid?': 'string' }),
      'relations?': type(type({ 'id?': 'string', 'type?': 'string' })).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisApiIdVersionsApiVersionIdTestsuite = os
  .route({
    method: 'GET',
    path: '/apis/{apiId}/versions/{apiVersionId}/testsuite',
    tags: ['API', 'Relations'],
    summary: 'Get test suite relations',
    description:
      'This call fetches all the relations by type which are linked to the specified API version along with their details.\n\nThe response will contain an array with key `{{relationType}}`. Each of the item will consist of all the details related each of the relation.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Get test suite relations',
  })
  .input(type({ apiId: type('string'), apiVersionId: type('string') }))
  .output(
    type({
      'testsuite?': type(
        type({
          'collectionId?': 'string',
          'id?': 'string',
          'name?': 'string',
          'updatedAt?': 'string',
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisApiIdVersionsApiVersionIdEntityTypeEntityIdSyncWithSchema = os
  .route({
    method: 'PUT',
    path: '/apis/{apiId}/versions/{apiVersionId}/{entityType}/{entityId}/syncWithSchema',
    tags: ['API', 'Relations'],
    summary: 'Sync relations with schema',
    description:
      'This call allows you to keep the relation in sync with the API schema.\n\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Successful sync',
  })
  .input(
    type({
      apiId: type('string'),
      apiVersionId: type('string'),
      entityType: type('string'),
      entityId: type('string'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
