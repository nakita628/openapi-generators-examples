import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getApis: oc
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
    ),
  postApis: oc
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
    ),
  getApisApiId: oc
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
    ),
  putApisApiId: oc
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
      type({
        apiId: type('string'),
        'api?': type({ 'description?': 'string', 'name?': 'string' }),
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
    ),
  deleteApisApiId: oc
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
    .output(type({ 'api?': type({ 'id?': 'string' }) })),
  getApisApiIdVersions: oc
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
    ),
  postApisApiIdVersions: oc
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
    .output(type({ 'version?': type({ 'api?': 'string', 'id?': 'string', 'name?': 'string' }) })),
  getApisApiIdVersionsApiVersionId: oc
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
    ),
  putApisApiIdVersionsApiVersionId: oc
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
    ),
  deleteApisApiIdVersionsApiVersionId: oc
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
    .output(type({ 'version?': type({ 'id?': 'string' }) })),
  getApisApiIdVersionsApiVersionIdContracttest: oc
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
    ),
  getApisApiIdVersionsApiVersionIdDocumentation: oc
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
    ),
  getApisApiIdVersionsApiVersionIdEnvironment: oc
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
    ),
  getApisApiIdVersionsApiVersionIdIntegrationtest: oc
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
    ),
  getApisApiIdVersionsApiVersionIdMonitor: oc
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
    ),
  getApisApiIdVersionsApiVersionIdRelations: oc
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
    ),
  postApisApiIdVersionsApiVersionIdRelations: oc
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
    ),
  postApisApiIdVersionsApiVersionIdSchemas: oc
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
    ),
  getApisApiIdVersionsApiVersionIdSchemasSchemaId: oc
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
    ),
  putApisApiIdVersionsApiVersionIdSchemasSchemaId: oc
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
    ),
  postApisApiIdVersionsApiVersionIdSchemasSchemaIdCollections: oc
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
    ),
  getApisApiIdVersionsApiVersionIdTestsuite: oc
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
    ),
  putApisApiIdVersionsApiVersionIdEntityTypeEntityIdSyncWithSchema: oc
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
    .output(type({ 'success?': 'boolean' })),
  getCollections: oc
    .route({
      method: 'GET',
      path: '/collections',
      tags: ['Collections'],
      summary: 'All Collections',
      description:
        'The `/collections` endpoint returns a list of all [collections](https://www.getpostman.com/docs/collections) that are accessible by you. The list includes your own collections and the collections that you have subscribed to.\n\nThe response contains an array of collection information containing the `name`, `id`, `owner` and `uid` of each collection.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      successDescription: 'Valid Response',
    })
    .output(
      type({
        'collections?': type(
          type({ 'id?': 'string', 'name?': 'string', 'owner?': 'string', 'uid?': 'string' }),
        ).array(),
      }),
    ),
  postCollections: oc
    .route({
      method: 'POST',
      path: '/collections',
      tags: ['Collections'],
      summary: 'Create Collection',
      description:
        'This endpoint allows you to create collections using the Postman Collection v2 format. For more information about the v2 schema, check the format [here](https://schema.getpostman.com/json/collection/v2.0.0/docs/index.html).\n\nOn successful creation of the collection, the response returns the collection `name`, `id` and the `uid`.\n\nYou can also specify the context of a workspace to create a collection in directly by passing the `workspace` as a query param.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      successDescription: 'Create Collection in a Workspace',
    })
    .input(
      type({
        'collection?': type({
          'info?': type({ 'description?': 'string', 'name?': 'string', 'schema?': 'string' }),
          'item?': type(
            type({
              'item?': type(
                type({
                  'name?': 'string',
                  'request?': type({
                    'body?': type({ 'mode?': 'string', 'raw?': 'string' }),
                    'description?': 'string',
                    'header?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
                    'method?': 'string',
                    'url?': 'string',
                  }),
                }),
              ).array(),
              'name?': 'string',
            }),
          ).array(),
        }),
      }),
    )
    .output(
      type({ 'collection?': type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }) }),
    ),
  postCollectionsForkCollectionUid: oc
    .route({
      method: 'POST',
      path: '/collections/fork/{collection_uid}',
      tags: ['Collections'],
      summary: 'Create a Fork',
      description:
        'This endpoint allows you to create a fork from an existing collection.\n\nOn successful creation of the collection, the response returns the collection `name`, `id`, `uid` along with `fork` information.\n\nYou can also specify the context of a workspace to fork a collection in by passing the `workspace` as a query param.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    })
    .input(
      type({
        collection_uid: type('string'),
        'workspace?': type('string'),
        'name?': type('string'),
      }),
    ),
  postCollectionsMerge: oc
    .route({
      method: 'POST',
      path: '/collections/merge',
      tags: ['Collections'],
      summary: 'Merge a Fork',
      description:
        'This endpoint allows you to merge a forked collection back to its destination collection.\n\nOn successful creation of the collection, the response returns the collection `name`, `id` and `uid`.\n\nYou need to specify the fork UID (as `source`) and destination collection UID (as `destination`) in the request body.\n\nOptionally, you can also specify the merge strategy as either `deleteSource` or `updateSourceWithDestination`. Following is an explanation of the merge strategies\n\n| Merge Strategy | Behaviour |\n| --- | --- |\n| deleteSource | Forked collection is deleted after merging |\n| updateSourceWithDestination | Forked collection is up to date with changes in destination collection |\n\nIf the collections cannot be merged (due to conflicts), appropriate error messages will be returned.\n\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    })
    .input(type({ 'destination?': 'string', 'source?': 'string', 'strategy?': 'string' })),
  getCollectionsCollectionUid: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_uid}',
      tags: ['Collections'],
      summary: 'Single Collection ',
      description:
        'Access the contents of a collection that is accessible to you using its unique id (`uid`).\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      successDescription: 'Valid Response',
    })
    .input(type({ collection_uid: type('string') }))
    .output(
      type({
        'collection?': type({
          'info?': type({
            '_postman_id?': 'string',
            'description?': 'string',
            'name?': 'string',
            'schema?': 'string',
          }),
          'item?': type(
            type({
              'event?': type(
                type({
                  'listen?': 'string',
                  'script?': type({ 'exec?': 'string', 'type?': 'string' }),
                }),
              ).array(),
              'id?': 'string',
              'name?': 'string',
              'request?': type({
                'body?': type({ 'formdata?': 'unknown[]', 'mode?': 'string' }),
                'description?': 'string',
                'header?': type(
                  type({ 'description?': 'string', 'key?': 'string', 'value?': 'string' }),
                ).array(),
                'method?': 'string',
                'url?': 'string',
              }),
              'response?': 'unknown[]',
            }),
          ).array(),
          'variables?': 'unknown[]',
        }),
      }),
    ),
  putCollectionsCollectionUid: oc
    .route({
      method: 'PUT',
      path: '/collections/{collection_uid}',
      tags: ['Collections'],
      summary: 'Update Collection',
      description:
        'This endpoint allows you to update an existing collection using the Postman Collection v2 format. For more information about the v2 schema, check the format [here](https://schema.getpostman.com/json/collection/v2.0.0/docs/index.html).\n\nOn successful updation of the collection, the response returns the collection `name`, `id` and `uid`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.\n\nNote: Please be careful when trying to update the collection, as the existing collection will be replaced by the request body.',
      successDescription: 'Collection Updated',
    })
    .input(
      type({
        collection_uid: type('string'),
        'collection?': type({
          'info?': type({
            '_postman_id?': 'string',
            'description?': 'string',
            'name?': 'string',
            'schema?': 'string',
          }),
          'item?': type(
            type({
              'item?': type(
                type({
                  'name?': 'string',
                  'request?': type({
                    'body?': type({ 'mode?': 'string', 'raw?': 'string' }),
                    'description?': 'string',
                    'header?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
                    'method?': 'string',
                    'url?': 'string',
                  }),
                }),
              ).array(),
              'name?': 'string',
            }),
          ).array(),
        }),
      }),
    )
    .output(
      type({ 'collection?': type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }) }),
    ),
  deleteCollectionsCollectionUid: oc
    .route({
      method: 'DELETE',
      path: '/collections/{collection_uid}',
      tags: ['Collections'],
      summary: 'Delete Collection',
      description:
        'This endpoint allows you to delete an existing collection.\n\nOn successful deletion of the collection, the response returns the `id` and `uid`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      successDescription: 'Collection Deleted',
    })
    .input(type({ collection_uid: type('string') }))
    .output(type({ 'collection?': type({ 'id?': 'string', 'uid?': 'string' }) })),
  getEnvironments: oc
    .route({
      method: 'GET',
      path: '/environments',
      tags: ['Environments'],
      summary: 'All Environments',
      description:
        'The `/environments` endpoint returns a list of all [environments](https://www.getpostman.com/docs/environments) that belong to you..\n\nThe response contains an array of environments\' information containing the `name`, `id`, `owner` and `uid` of each environment.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      successDescription: 'Valid Response',
    })
    .output(
      type({
        'environments?': type(
          type({ 'id?': 'string', 'name?': 'string', 'owner?': 'string', 'uid?': 'string' }),
        ).array(),
      }),
    ),
  postEnvironments: oc
    .route({
      method: 'POST',
      path: '/environments',
      tags: ['Environments'],
      summary: 'Create Environment',
      description:
        'A sample body is added to the request that conforms to the following JSON schema:\n\n```json\n{\n  "type": "object",\n  "properties": {\n    "environment": {\n      "type": "object",\n      "properties": {\n        "name": {\n              "type": "string",\n              "maxLength": 254,\n              "minLength": 1\n            },\n        "values": {\n          "type": "array",\n          "maxItems": 100,\n          "additionalItems": false,\n          "items": {\n              "type": "object",\n              "properties": {\n                "key": {\n                  "type": "string",\n                  "maxLength": 254\n                  "minLength": 1\n                },\n                "value": { "type": "string" },\n                "enabled": { "type": "boolean" }\n              },\n              "required": ["key", "value"]\n            }\n        }\n      },\n      "required": ["name"]\n    }\n  },\n  "required": ["environment"]\n}\n```\n\nOn successful creation of the environment, the API returns the environment name and `id`.\n\nYou can also specify the context of a workspace to create an environment in directly by passing the `workspace` as a query param.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      successDescription: 'Successful Response',
    })
    .input(
      type({
        'environment?': type({
          'name?': 'string',
          'values?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
        }),
      }),
    )
    .output(
      type({ 'environment?': type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }) }),
    ),
  getEnvironmentsEnvironmentUid: oc
    .route({
      method: 'GET',
      path: '/environments/{environment_uid}',
      tags: ['Environments'],
      summary: 'Single Environment',
      description:
        'Access the contents of an environment that is accessible to you using its unique id (`uid`).\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      successDescription: 'Valid Response',
    })
    .input(type({ environment_uid: type('string') }))
    .output(
      type({
        'environment?': type({
          'id?': 'string',
          'name?': 'string',
          'values?': type(
            type({
              'enabled?': 'boolean',
              'hovered?': 'boolean',
              'key?': 'string',
              'type?': 'string',
              'value?': 'string',
            }),
          ).array(),
        }),
      }),
    ),
  putEnvironmentsEnvironmentUid: oc
    .route({
      method: 'PUT',
      path: '/environments/{environment_uid}',
      tags: ['Environments'],
      summary: 'Update Environment',
      description:
        'This endpoint replaces an existing environment.\n\nA sample body is added to the request that conforms to the following JSON schema:\n\n```json\n{\n\t"type": "object",\n\t"properties": {\n\t\t"environment": {\n\t\t\t"type": "object",\n\t\t\t"properties": {\n\t\t\t\t"name": {\n\t\t\t\t\t"type": "string",\n\t\t\t\t\t"maxLength": 254,\n\t\t\t\t\t"minLength": 1\n\t\t\t\t},\n\t\t\t\t"values": {\n\t\t\t\t\t"type": "array",\n\t\t\t\t\t"maxItems": 100,\n\t\t\t\t\t"additionalItems": false,\n\t\t\t\t\t"items": {\n\t\t\t\t\t\t"type": "object",\n\t\t\t\t\t\t"properties": {\n\t\t\t\t\t\t\t"key": {\n\t\t\t\t\t\t\t\t"type": "string",\n\t\t\t\t\t\t\t\t"maxLength": 254,\n\t\t\t\t\t\t\t\t"minLength": 1\n\t\t\t\t\t\t\t},\n\t\t\t\t\t\t\t"value": {\n\t\t\t\t\t\t\t\t"type": "string",\n\t\t\t\t\t\t\t\t"maxLength": 254,\n\t\t\t\t\t\t\t\t"minLength": 1\n\t\t\t\t\t\t\t},\n\t\t\t\t\t\t\t"type": {\n\t\t\t\t\t\t\t\t"type": "string"\n\t\t\t\t\t\t\t},\n\t\t\t\t\t\t\t"enabled": {\n\t\t\t\t\t\t\t\t"type": "boolean"\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t},\n\t\t\t\t\t\t"required": [\n\t\t\t\t\t\t\t"key",\n\t\t\t\t\t\t\t"value"\n\t\t\t\t\t\t]\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t},\n\t"required": [\n\t\t"environment"\n\t]\n}\n```\n\nOn successful updation of the environment, the API returns the environment name and `id`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      successDescription: 'Successful Response',
    })
    .input(
      type({
        environment_uid: type('string'),
        'environment?': type({
          'name?': 'string',
          'values?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
        }),
      }),
    )
    .output(
      type({ 'environment?': type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }) }),
    ),
  deleteEnvironmentsEnvironmentUid: oc
    .route({
      method: 'DELETE',
      path: '/environments/{environment_uid}',
      tags: ['Environments'],
      summary: 'Delete Environment',
      description:
        'This endpoint allows you to delete a single environment based on an environment\'s unique `uid`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      successDescription: 'Environment Deleted',
    })
    .input(type({ environment_uid: type('string') }))
    .output(type({ 'environment?': type({ 'id?': 'string', 'uid?': 'string' }) })),
  postImportExported: oc
    .route({
      method: 'POST',
      path: '/import/exported',
      tags: ['Import'],
      summary: 'Import exported data',
      description:
        'This endpoint allows you to import your exported Postman data.\nFor more information about how you can export your data, refer <a href="https://go.postman.co/me/export">Export your Postman data.</a>\n\nOn successful imports, the response will be an array with Each element contaning `id`, `name` and `uid` of entities created.\n\n**Note**: Refer to examples for different scenarios.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header.',
      successDescription:
        'Success: Import to a specific workspace with workspace ID passed as a query parameter',
    })
    .output(
      type({
        'collections?': type(
          type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
        ).array(),
      }),
    ),
  postImportOpenapi: oc
    .route({
      method: 'POST',
      path: '/import/openapi',
      tags: ['Import'],
      summary: 'Import external API specification',
      description:
        'This endpoint allows you to import external API specifications into Postman.\n\nCurrently, this endpoint only supports the <a href="https://github.com/OAI/OpenAPI-Specification/blob/master/versions/3.0.2.md">OpenAPI</a> specification, for which the `importType` will be `openapi`.\n\nOn a successful import, the response will be an array with each element contaning `id`, `name` and `uid` of entities created.\n\nSupported `type`s:\n\n- string\n- json\n- file\n\nThe `input` parameter should be defined based on the `type`.\n\n> To import a file, request body must be form-data with `type` param set to `file`.\n\n**Note**: Refer to examples for different scenarios.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header.',
      successDescription:
        'Success: Import to a specific workspace with workspace ID passed as a query parameter',
    })
    .input(
      type({
        'input?': type({
          'info?': type({
            'license?': type({ 'name?': 'string' }),
            'title?': 'string',
            'version?': 'string',
          }),
          'openapi?': 'string',
          'paths?': type({
            '/pets?': type({
              'get?': type({
                'operationId?': 'string',
                'parameters?': type(
                  type({
                    'description?': 'string',
                    'in?': 'string',
                    'name?': 'string',
                    'required?': 'boolean',
                    'schema?': type({ 'format?': 'string', 'type?': 'string' }),
                  }),
                ).array(),
                'responses?': type({
                  'default?': type({
                    'content?': type({
                      'application/json?': type({
                        'schema?': type({
                          'properties?': type({
                            'code?': type({ 'format?': 'string', 'type?': 'string' }),
                            'message?': type({ 'type?': 'string' }),
                          }),
                          'required?': 'string[]',
                        }),
                      }),
                    }),
                    'description?': 'string',
                  }),
                }),
                'summary?': 'string',
              }),
            }),
          }),
          'servers?': type(type({ 'url?': 'string' })).array(),
        }),
        'type?': 'string',
      }),
    )
    .output(
      type({
        'collections?': type(
          type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
        ).array(),
      }),
    ),
  getMe: oc
    .route({
      method: 'GET',
      path: '/me',
      tags: ['User'],
      summary: 'API Key Owner',
      description:
        'the `/me` Postman API endpoint lets you access information about the authenticated user. You can retrieve the authenticated user\'s username, full name, e-mail address, and any other available information.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      successDescription: 'Valid Response',
    })
    .output(
      type({
        'operations?': type(
          type({ 'limit?': 'number', 'name?': 'string', 'overage?': 'number', 'usage?': 'number' }),
        ).array(),
        'user?': type({
          'avatar?': 'string',
          'email?': 'string',
          'fullName?': 'string',
          'id?': 'string',
          'isPublic?': 'boolean',
          'username?': 'string',
        }),
      }),
    ),
  getMocks: oc
    .route({
      method: 'GET',
      path: '/mocks',
      tags: ['Mocks'],
      summary: 'All Mocks',
      description:
        'This endpoint fetches all the mocks that you have created.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      successDescription: 'Successful Response',
    })
    .output(
      type({
        'mocks?': type(
          type({
            'collection?': 'string',
            'environment?': 'string',
            'id?': 'string',
            'mockUrl?': 'string',
            'owner?': 'string',
            'uid?': 'string',
          }),
        ).array(),
      }),
    ),
  postMocks: oc
    .route({
      method: 'POST',
      path: '/mocks',
      tags: ['Mocks'],
      summary: 'Create Mock',
      description:
        'This endpoint allows you to create a mock on a collection. You can also provide an environment UID to resolve any environment variables in the collection.\n\nYou can also specify the context of a workspace to create a mock in directly by passing the `workspace` as a query param.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      successDescription: 'Successful Response',
    })
    .input(type({ 'mock?': type({ 'collection?': 'string', 'environment?': 'string' }) }))
    .output(
      type({
        'mock?': type({
          'collection?': 'string',
          'environment?': 'string',
          'id?': 'string',
          'mockUrl?': 'string',
          'owner?': 'string',
          'uid?': 'string',
        }),
      }),
    ),
  getMocksMockUid: oc
    .route({
      method: 'GET',
      path: '/mocks/{mock_uid}',
      tags: ['Mocks'],
      summary: 'Single Mock',
      description:
        'This endpoint fetches you the basic information about a single mock using its `uid`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      successDescription: 'Successful Response',
    })
    .input(type({ mock_uid: type('string') }))
    .output(
      type({
        'mock?': type({
          'collection?': 'string',
          'environment?': 'string',
          'id?': 'string',
          'mockUrl?': 'string',
          'owner?': 'string',
          'uid?': 'string',
        }),
      }),
    ),
  putMocksMockUid: oc
    .route({
      method: 'PUT',
      path: '/mocks/{mock_uid}',
      tags: ['Mocks'],
      summary: 'Update Mock',
      description:
        'This endpoint allows you to update a mock you have created using its `uid`. The endpoint allows you to edit fields,\n* name\n* environment\n* description\n* private\n* versionTag\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      successDescription: 'success Response',
    })
    .input(
      type({
        mock_uid: type('string'),
        'mock?': type({
          'description?': 'string',
          'environment?': 'string',
          'name?': 'string',
          'private?': 'boolean',
          'versionTag?': 'string',
        }),
      }),
    )
    .output(
      type({
        'mock?': type({
          'collection?': 'string',
          'config?': type({
            'headers?': 'unknown[]',
            'matchBody?': 'boolean',
            'matchQueryParams?': 'boolean',
            'matchWildcards?': 'boolean',
          }),
          'environment?': 'string',
          'id?': 'string',
          'mockUrl?': 'string',
          'name?': 'string',
          'owner?': 'string',
          'uid?': 'string',
        }),
      }),
    ),
  deleteMocksMockUid: oc
    .route({
      method: 'DELETE',
      path: '/mocks/{mock_uid}',
      tags: ['Mocks'],
      summary: 'Delete Mock',
      description:
        'This endpoint allows you to delete an existing mock using its `uid`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      successDescription: 'Successful Response',
    })
    .input(type({ mock_uid: type('string') }))
    .output(type({ 'mock?': type({ 'id?': 'string', 'uid?': 'string' }) })),
  postMocksMockUidPublish: oc
    .route({
      method: 'POST',
      path: '/mocks/{mock_uid}/publish',
      tags: ['Mocks'],
      summary: 'Publish Mock',
      description:
        'This endpoint publishes the mock you have created using its `uid`\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key ` request header or `apikey` URL query parameter.',
      successDescription: 'Success Response',
    })
    .input(type({ mock_uid: type('string') }))
    .output(type({ 'mock?': type({ 'id?': 'string' }) })),
  deleteMocksMockUidUnpublish: oc
    .route({
      method: 'DELETE',
      path: '/mocks/{mock_uid}/unpublish',
      tags: ['Mocks'],
      summary: 'Unpublish Mock',
      description:
        'This endpoint unpublishes the mock you have created using its `uid`\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key ` request header or `apikey` URL query parameter.',
      successDescription: 'Success Response',
    })
    .input(type({ mock_uid: type('string') }))
    .output(type({ 'mock?': type({ 'id?': 'string' }) })),
  getMonitors: oc
    .route({
      method: 'GET',
      path: '/monitors',
      tags: ['Monitors'],
      summary: 'All Monitors',
      description:
        'The `/monitors` endpoint returns a list of all [monitors](https://monitor.getpostman.com/) that are accessible by you.\n\nThe response contains an array of monitors information containing the `name`, `id`, `owner` and `uid` of each monitor.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      successDescription: 'Successful Response',
    })
    .output(
      type({
        'monitors?': type(
          type({ 'id?': 'string', 'name?': 'string', 'owner?': 'string', 'uid?': 'string' }),
        ).array(),
      }),
    ),
  postMonitors: oc
    .route({
      method: 'POST',
      path: '/monitors',
      tags: ['Monitors'],
      summary: 'Create Monitor',
      description:
        'This endpoint allows you to create a monitor.\n\nSome sample `cron` values are:\n\n| Frequency                  | Cron Pattern   |\n|-----------------------|----------------|\n| Every 5 minutes       | `*/5 * * * *`  |\n| Every 30 minutes     | `*/30 * * * *` |\n| Every Hour         | `0 */1 * * *`  |\n| Every 6 Hours      | `0 */6 * * *`  |\n| Every day at 5pm    | `0 17 * * *`   |\n| Every Monday at 12pm  | `0 12 * * MON` |\n| Every weekday (Monday - Friday) at 6am | `0 6 * * MON-FRI` |\n\nNote: Currently, you can only create monitors at some limited schedules. You can head to [Postman Monitors](https://monitor.getpostman.com) to see the allowed schedules. \n\nFor more information about the format of the `timezone` value, check this [list of time zones.](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)\n\nYou can also specify the context of a workspace to create a monitor in directly by passing the `workspace` as a query param.\n\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      successDescription: 'Create Monitor in a Workspace',
    })
    .input(
      type({
        'monitor?': type({
          'collection?': 'string',
          'environment?': 'string',
          'name?': 'string',
          'schedule?': type({ 'cron?': 'string', 'timezone?': 'string' }),
        }),
      }),
    )
    .output(type({ 'monitor?': type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }) })),
  getMonitorsMonitorUid: oc
    .route({
      method: 'GET',
      path: '/monitors/{monitor_uid}',
      tags: ['Monitors'],
      summary: 'Single Monitor',
      description:
        'This endpoint fetches you basic information about the monitor using its `uid`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      successDescription: 'Successful Response',
    })
    .input(type({ monitor_uid: type('string') }))
    .output(
      type({
        'monitor?': type({
          'collectionUid?': 'string',
          'distribution?': 'unknown[]',
          'environmentUid?': 'string',
          'id?': 'string',
          'lastRun?': type({
            'finishedAt?': 'string',
            'startedAt?': 'string',
            'stats?': type({
              'assertions?': type({ 'failed?': 'number', 'total?': 'number' }),
              'requests?': type({ 'total?': 'number' }),
            }),
            'status?': 'string',
          }),
          'name?': 'string',
          'notifications?': type({
            'onError?': type(type({ 'email?': 'string' })).array(),
            'onFailure?': type(type({ 'email?': 'string' })).array(),
          }),
          'options?': type({
            'followRedirects?': 'boolean',
            'requestDelay?': 'number',
            'requestTimeout?': 'number',
            'strictSSL?': 'boolean',
          }),
          'owner?': 'string',
          'schedule?': type({ 'cron?': 'string', 'nextRun?': 'string', 'timezone?': 'string' }),
          'uid?': 'string',
        }),
      }),
    ),
  putMonitorsMonitorUid: oc
    .route({
      method: 'PUT',
      path: '/monitors/{monitor_uid}',
      tags: ['Monitors'],
      summary: 'Update Monitor',
      description:
        'This endpoint allows you to update a monitor using its `uid`. Only the monitor name and its schedule can be updated.\n\nSome example `cron` values are:\n\n| Frequency                  | Cron Pattern   |\n|-----------------------|----------------|\n| Every 5 minutes       | `*/5 * * * *`  |\n| Every 30 minutes     | `*/30 * * * *` |\n| Every Hour         | `0 */1 * * *`  |\n| Every 6 Hours      | `0 */6 * * *`  |\n| Every day at 5pm    | `0 17 * * *`   |\n| Every Monday at 12pm  | `0 12 * * MON` |\n| Every weekday (Monday - Friday) at 6am | `0 6 * * MON-FRI` |\n\nNote: Currently, you can only create monitors at some limited schedules. You can head to [Postman Monitors](https://monitor.getpostman.com) to see the allowed schedules. \n\nFor more information about the format of the `timezone` value, check this [list of time zones.](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      successDescription: 'Monitor Updated',
    })
    .input(
      type({
        monitor_uid: type('string'),
        'monitor?': type({
          'name?': 'string',
          'schedule?': type({ 'cron?': 'string', 'timezone?': 'string' }),
        }),
      }),
    )
    .output(type({ 'monitor?': type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }) })),
  deleteMonitorsMonitorUid: oc
    .route({
      method: 'DELETE',
      path: '/monitors/{monitor_uid}',
      tags: ['Monitors'],
      summary: 'Delete Monitor',
      description:
        'This endpoint can be used to delete an existing monitor using its `uid`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      successDescription: 'Monitor Deleted',
    })
    .input(type({ monitor_uid: type('string') }))
    .output(type({ 'monitor?': type({ 'id?': 'string', 'uid?': 'string' }) })),
  postMonitorsMonitorUidRun: oc
    .route({
      method: 'POST',
      path: '/monitors/{monitor_uid}/run',
      tags: ['Monitors'],
      summary: 'Run a Monitor',
      description:
        'This endpoint will run the monitor instantly and wait for the monitor to run completely. It responds with the run results.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      successDescription: 'Monitor Run with Errors',
    })
    .input(type({ monitor_uid: type('string') }))
    .output(
      type({
        'run?': type({
          'executions?': type(
            type({
              'id?': 'number',
              'item?': type({ 'id?': 'string', 'name?': 'string' }),
              'request?': type({
                'body?': type({ 'contentLength?': 'number', 'mode?': 'string' }),
                'headers?': type({
                  'accept?': 'string',
                  'accept-encoding?': 'string',
                  'content-length?': 'number',
                  'content-type?': 'string',
                }),
                'method?': 'string',
                'timestamp?': 'string',
                'url?': 'string',
              }),
              'response?': type({
                'body?': type({ 'contentLength?': 'number' }),
                'code?': 'number',
                'headers?': type({
                  'connection?': 'string',
                  'content-encoding?': 'string',
                  'content-type?': 'string',
                  'date?': 'string',
                  'transfer-encoding?': 'string',
                }),
                'responseSize?': 'number',
                'responseTime?': 'number',
              }),
            }),
          ).array(),
          'failures?': type(
            type({
              'assertion?': type({ 'Status code is 400?': 'boolean' }),
              'executionId?': 'number',
              'message?': 'string',
              'name?': 'string',
            }),
          ).array(),
          'info?': type({
            'collectionUid?': 'string',
            'finishedAt?': 'string',
            'jobId?': 'string',
            'monitorId?': 'string',
            'name?': 'string',
            'startedAt?': 'string',
            'status?': 'string',
          }),
          'stats?': type({
            'assertions?': type({ 'failed?': 'number', 'total?': 'number' }),
            'requests?': type({ 'failed?': 'number', 'total?': 'number' }),
          }),
        }),
      }),
    ),
  postWebhooks: oc
    .route({
      method: 'POST',
      path: '/webhooks',
      tags: ['Webhooks'],
      summary: 'Create Webhook',
      description:
        "Create a webhook that triggers a collection with your custom payload.\n\nYou can specify the webhook name and the collection to trigger by using the following attributes of the `webhook` object on your JSON body:\n\n* `name`: the name of the webhook that you're creating.\n* `collection`: the ID of the collection that you want to trigger once this webhook is called.\n\nOnce created, the webhook URL can be retrieved by accessing the `webhookUrl` attribute of the `webhook` object on the response JSON payload.",
    })
    .input(
      type({
        'workspace?': type('string'),
        'webhook?': type({ 'collection?': 'string', 'name?': 'string' }),
      }),
    ),
  getWorkspaces: oc
    .route({
      method: 'GET',
      path: '/workspaces',
      tags: ['Workspaces'],
      summary: 'All workspaces',
      description:
        'The `/workspaces` endpoint returns a list of all [workspaces](https://www.getpostman.com/docs/v6/postman/workspaces/intro_to_workspaces) that is accessible by you. The list includes your own workspaces and the workspaces that you have access to.\n\nThe response contains an array of collection information containing the `name`, `id`, and `type` of each workspace.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      successDescription: 'Valid Response',
    })
    .output(
      type({
        'workspaces?': type(
          type({ 'id?': 'string', 'name?': 'string', 'type?': 'string' }),
        ).array(),
      }),
    ),
  postWorkspaces: oc
    .route({
      method: 'POST',
      path: '/workspaces',
      tags: ['Workspaces'],
      summary: 'Create Workspace',
      description:
        'This endpoint allows you to create a workspace and populate it with entities like `collections`, `environments`, `mocks` and `monitors` using their `uid`.\n\nOn successful creation of the workspace, the response returns the workspcae `name` and `id`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      successDescription: 'Successful Response',
    })
    .input(
      type({
        'workspace?': type({
          'collections?': type(
            type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
          ).array(),
          'description?': 'string',
          'environments?': type(
            type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
          ).array(),
          'mocks?': type(type({ 'id?': 'string' })).array(),
          'monitors?': type(type({ 'id?': 'string' })).array(),
          'name?': 'string',
          'type?': 'string',
        }),
      }),
    )
    .output(type({ 'workspace?': type({ 'id?': 'string', 'name?': 'string' }) })),
  getWorkspacesWorkspaceId: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspace_id}',
      tags: ['Workspaces'],
      summary: 'Single workspace',
      description:
        'Access the contents of a workspace that is accessible to you using its id (`id`). Includes the collections, environments, mocks and monitors of that workspace.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      successDescription: 'Valid Response',
    })
    .input(type({ workspace_id: type('string') }))
    .output(
      type({
        'workspace?': type({
          'collections?': type(
            type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
          ).array(),
          'description?': 'string',
          'environments?': type(
            type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
          ).array(),
          'id?': 'string',
          'name?': 'string',
          'type?': 'string',
        }),
      }),
    ),
  putWorkspacesWorkspaceId: oc
    .route({
      method: 'PUT',
      path: '/workspaces/{workspace_id}',
      tags: ['Workspaces'],
      summary: 'Update Workspace',
      description:
        'This endpoint allows you to update a workspace and update it\'s association to entities like `collections`, `environments`, `mocks` and `monitors` using their `uid`.\n\nOn successful updation of the workspace, the response returns the workspcae `name` and `id`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.\n\n**Note** : The endpoint expects you to send the desired state of the workspace in terms of the associated entities so be careful when trying to update these entities.\n\nFor eg. if your workspace has collections A and B, and in the update call, you send C\'s uid in the collections array, then A and B would be removed from the workspace and C would be added.',
      successDescription: 'Successful Response',
    })
    .input(
      type({
        workspace_id: type('string'),
        'workspace?': type({
          'collections?': type(
            type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
          ).array(),
          'description?': 'string',
          'environments?': type(
            type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
          ).array(),
          'mocks?': type(type({ 'id?': 'string' })).array(),
          'monitors?': type(type({ 'id?': 'string' })).array(),
          'name?': 'string',
        }),
      }),
    )
    .output(type({ 'workspace?': type({ 'id?': 'string', 'name?': 'string' }) })),
  deleteWorkspacesWorkspaceId: oc
    .route({
      method: 'DELETE',
      path: '/workspaces/{workspace_id}',
      tags: ['Workspaces'],
      summary: 'Delete Workspace',
      description:
        'This endpoint allows you to delete an existing workspace.\n\nOn successful deletion of the workspace, the response returns the `id`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      successDescription: 'Successful Response',
    })
    .input(type({ workspace_id: type('string') }))
    .output(type({ 'workspace?': type({ 'id?': 'string' }) })),
}
