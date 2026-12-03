import { oc } from '@orpc/contract'
import * as z from 'zod'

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
      z.object({
        workspace: z
          .string()
          .meta({ examples: ['{{workspaceId}}'] })
          .exactOptional(),
        since: z
          .string()
          .meta({ examples: ['{{since}}'] })
          .exactOptional(),
        until: z
          .string()
          .meta({ examples: ['{{until}}'] })
          .exactOptional(),
        createdBy: z
          .string()
          .meta({ examples: ['{{createdBy}}'] })
          .exactOptional(),
        updatedBy: z
          .string()
          .meta({ examples: ['{{updatedBy}}'] })
          .exactOptional(),
        isPublic: z
          .string()
          .meta({ examples: ['{{isPublic}}'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['{{name}}'] })
          .exactOptional(),
        summary: z
          .string()
          .meta({ examples: ['{{summary}}'] })
          .exactOptional(),
        description: z
          .string()
          .meta({ examples: ['{{description}}'] })
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['{{sort}}'] })
          .exactOptional(),
        direction: z
          .string()
          .meta({ examples: ['{{direction}}'] })
          .exactOptional(),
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
      z.object({
        workspace: z
          .string()
          .meta({ examples: ['{{workspaceId}}'] })
          .exactOptional(),
        api: z
          .object({
            description: z
              .string()
              .meta({ examples: ['This is description.'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Sync Service API'] })
              .exactOptional(),
            summary: z
              .string()
              .meta({ examples: ['This is supposed to be a short summary.'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        api: z
          .object({
            createdAt: z
              .string()
              .meta({ examples: ['2019-02-12 19:34:49'] })
              .exactOptional(),
            createdBy: z
              .string()
              .meta({ examples: ['5665'] })
              .exactOptional(),
            description: z
              .string()
              .meta({ examples: ['This is supposed to handle markdown *descriptions*.'] })
              .exactOptional(),
            id: z
              .string()
              .meta({ examples: ['387c2863-6ee3-4a56-8210-225f774edade'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Sync API'] })
              .exactOptional(),
            summary: z
              .string()
              .meta({ examples: ['This is a summary'] })
              .exactOptional(),
            updatedAt: z
              .string()
              .meta({ examples: ['2019-02-12 19:34:49'] })
              .exactOptional(),
          })
          .exactOptional(),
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
    .input(z.object({ apiId: z.string() }))
    .output(
      z.object({
        api: z
          .object({
            createdAt: z
              .string()
              .meta({ examples: ['2019-02-12 19:34:49'] })
              .exactOptional(),
            createdBy: z
              .string()
              .meta({ examples: ['5665'] })
              .exactOptional(),
            description: z
              .string()
              .meta({ examples: ['This is a description.This is a description.'] })
              .exactOptional(),
            id: z
              .string()
              .meta({ examples: ['387c2863-6ee3-4a56-8210-225f774edade'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Sync API'] })
              .exactOptional(),
            summary: z
              .string()
              .meta({ examples: ['This is a summary'] })
              .exactOptional(),
            updatedAt: z
              .string()
              .meta({ examples: ['2019-02-12 19:34:49'] })
              .exactOptional(),
          })
          .exactOptional(),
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
      z.object({
        apiId: z.string(),
        api: z
          .object({
            description: z
              .string()
              .meta({ examples: ['This is an updated Description'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['New name'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        api: z
          .object({
            createdAt: z
              .string()
              .meta({ examples: ['2019-02-12 19:34:49'] })
              .exactOptional(),
            createdBy: z
              .string()
              .meta({ examples: ['5665'] })
              .exactOptional(),
            description: z
              .string()
              .meta({ examples: ['This is a description.'] })
              .exactOptional(),
            id: z
              .string()
              .meta({ examples: ['387c2863-6ee3-4a56-8210-225f774edade'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Sync API'] })
              .exactOptional(),
            summary: z
              .string()
              .meta({ examples: ['This is a summary'] })
              .exactOptional(),
            updatedAt: z
              .string()
              .meta({ examples: ['2019-02-12 19:34:49'] })
              .exactOptional(),
          })
          .exactOptional(),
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
    .input(z.object({ apiId: z.string() }))
    .output(
      z.object({
        api: z
          .object({
            id: z
              .string()
              .meta({ examples: ['387c2863-6ee3-4a56-8210-225f774edade'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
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
    .input(z.object({ apiId: z.string() }))
    .output(
      z.object({
        versions: z
          .array(
            z.object({
              createdAt: z
                .string()
                .meta({ examples: ['2019-02-12 19:34:49'] })
                .exactOptional(),
              createdBy: z
                .string()
                .meta({ examples: ['5665'] })
                .exactOptional(),
              description: z
                .string()
                .meta({ examples: ['Description'] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['024660a6-c837-46ca-91d8-7e8dd7c669de'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['0.1'] })
                .exactOptional(),
              summary: z
                .string()
                .meta({ examples: ['Summary'] })
                .exactOptional(),
              updatedAt: z
                .string()
                .meta({ examples: ['2019-02-12 19:34:49'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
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
      z.object({
        apiId: z.string(),
        version: z
          .object({
            name: z
              .string()
              .meta({ examples: ['1.0'] })
              .exactOptional(),
            source: z
              .object({
                id: z
                  .string()
                  .meta({ examples: ['{{apiVersionId}}'] })
                  .exactOptional(),
                relations: z
                  .object({
                    documentation: z
                      .boolean()
                      .meta({ examples: [true] })
                      .exactOptional(),
                    mock: z
                      .boolean()
                      .meta({ examples: [true] })
                      .exactOptional(),
                    monitor: z
                      .boolean()
                      .meta({ examples: [true] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                schema: z
                  .boolean()
                  .meta({ examples: [true] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        version: z
          .object({
            api: z
              .string()
              .meta({ examples: ['2b95d07c-8379-4bd1-924f-e7e1af185284'] })
              .exactOptional(),
            id: z
              .string()
              .meta({ examples: ['d71cf403-c549-4c7c-9dc6-a6a105acf67c'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['1.0'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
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
    .input(z.object({ apiId: z.string(), apiVersionId: z.string() }))
    .output(
      z.object({
        version: z
          .object({
            api: z
              .string()
              .meta({ examples: ['06e41ca3-8bea-4bc5-a726-70338b9f1940'] })
              .exactOptional(),
            createdAt: z
              .string()
              .meta({ examples: ['2019-07-21T16:31:15.000Z'] })
              .exactOptional(),
            createdBy: z
              .string()
              .meta({ examples: ['5665'] })
              .exactOptional(),
            id: z
              .string()
              .meta({ examples: ['03c17f53-7e2e-427d-b55a-006b244f29ff'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['0.1'] })
              .exactOptional(),
            schema: z
              .array(z.string().meta({ examples: ['3484cd1e-e00d-4c39-aea4-539663afe898'] }))
              .exactOptional(),
            updatedAt: z
              .string()
              .meta({ examples: ['2019-07-21T16:31:15.000Z'] })
              .exactOptional(),
            updatedBy: z
              .string()
              .meta({ examples: ['5665'] })
              .exactOptional(),
          })
          .exactOptional(),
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
      z.object({
        apiId: z.string(),
        apiVersionId: z.string(),
        version: z
          .object({
            name: z
              .string()
              .meta({ examples: ['2.0'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        version: z
          .object({
            api: z
              .string()
              .meta({ examples: ['2b95d07c-8379-4bd1-924f-e7e1af185284'] })
              .exactOptional(),
            createdAt: z
              .string()
              .meta({ examples: ['2019-07-26T11:24:15.000Z'] })
              .exactOptional(),
            createdBy: z
              .string()
              .meta({ examples: ['12'] })
              .exactOptional(),
            id: z
              .string()
              .meta({ examples: ['d71cf403-c549-4c7c-9dc6-a6a105acf67c'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['2.0'] })
              .exactOptional(),
            updatedAt: z
              .string()
              .meta({ examples: ['2019-08-09T09:27:36.000Z'] })
              .exactOptional(),
            updatedBy: z
              .string()
              .meta({ examples: ['5665'] })
              .exactOptional(),
          })
          .exactOptional(),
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
    .input(z.object({ apiId: z.string(), apiVersionId: z.string() }))
    .output(
      z.object({
        version: z
          .object({
            id: z
              .string()
              .meta({ examples: ['03c17f53-7e2e-427d-b55a-006b244f29ff'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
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
    .input(z.object({ apiId: z.string(), apiVersionId: z.string() }))
    .output(
      z.object({
        contracttest: z
          .array(
            z.object({
              collectionId: z
                .string()
                .meta({ examples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['C test'] })
                .exactOptional(),
              updatedAt: z
                .string()
                .meta({ examples: ['2019-08-29T10:18:11.000Z'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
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
    .input(z.object({ apiId: z.string(), apiVersionId: z.string() }))
    .output(
      z.object({
        documentation: z
          .array(
            z.object({
              collectionId: z
                .string()
                .meta({ examples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['C test'] })
                .exactOptional(),
              updatedAt: z
                .string()
                .meta({ examples: ['2019-08-29T10:18:11.000Z'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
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
    .input(z.object({ apiId: z.string(), apiVersionId: z.string() }))
    .output(
      z.object({
        environment: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['C test'] })
                .exactOptional(),
              updatedAt: z
                .string()
                .meta({ examples: ['2019-08-29T10:18:11.000Z'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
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
    .input(z.object({ apiId: z.string(), apiVersionId: z.string() }))
    .output(
      z.object({
        integrationtest: z
          .array(
            z.object({
              collectionId: z
                .string()
                .meta({ examples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['C test'] })
                .exactOptional(),
              updatedAt: z
                .string()
                .meta({ examples: ['2019-08-29T10:18:11.000Z'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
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
    .input(z.object({ apiId: z.string(), apiVersionId: z.string() }))
    .output(
      z.object({
        monitor: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] })
                .exactOptional(),
              monitorId: z
                .string()
                .meta({ examples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['C test'] })
                .exactOptional(),
              updatedAt: z
                .string()
                .meta({ examples: ['2019-08-29T10:18:11.000Z'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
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
    .input(z.object({ apiId: z.string(), apiVersionId: z.string() }))
    .output(
      z.object({
        relations: z
          .object({
            contracttest: z
              .object({
                '2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2': z
                  .object({
                    id: z
                      .string()
                      .meta({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ examples: ['C test'] })
                      .exactOptional(),
                    updatedAt: z
                      .string()
                      .meta({ examples: ['2019-08-29T10:18:11.000Z'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            integrationtest: z
              .object({
                '521b0486-ab91-4d3a-9189-43c9380a0533': z
                  .object({
                    id: z
                      .string()
                      .meta({ examples: ['521b0486-ab91-4d3a-9189-43c9380a0533'] })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ examples: ['C1'] })
                      .exactOptional(),
                    updatedAt: z
                      .string()
                      .meta({ examples: ['2019-08-29T11:40:39.000Z'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                'a236b715-e682-460b-97b6-c1db24f7612e': z
                  .object({
                    id: z
                      .string()
                      .meta({ examples: ['a236b715-e682-460b-97b6-c1db24f7612e'] })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ examples: ['C test'] })
                      .exactOptional(),
                    updatedAt: z
                      .string()
                      .meta({ examples: ['2019-08-29T10:18:11.000Z'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            mock: z
              .object({
                '4ccd755f-2c80-481b-a262-49b55e12f5e1': z
                  .object({
                    id: z
                      .string()
                      .meta({ examples: ['4ccd755f-2c80-481b-a262-49b55e12f5e1'] })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ examples: ['Mock'] })
                      .exactOptional(),
                    updatedAt: z
                      .string()
                      .meta({ examples: ['2019-08-20T10:18:13.000Z'] })
                      .exactOptional(),
                    url: z
                      .string()
                      .meta({
                        examples: [
                          'https://4ccd755f-2c80-481b-a262-49b55e12f5e1.mock-beta.pstmn.io',
                        ],
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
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
      z.object({
        apiId: z.string(),
        apiVersionId: z.string(),
        contracttest: z.array(z.string().meta({ examples: ['collection-uid-1'] })).exactOptional(),
        documentation: z.array(z.string().meta({ examples: ['collection-uid-3'] })).exactOptional(),
        mock: z.array(z.string().meta({ examples: ['mock-uid-1'] })).exactOptional(),
        testsuite: z.array(z.string().meta({ examples: ['collection-uid-1'] })).exactOptional(),
      }),
    )
    .output(
      z.object({
        contracttest: z
          .array(z.string().meta({ examples: ['5bcece87-ca4b-4e75-a967-2a6845626164'] }))
          .exactOptional(),
        documentation: z
          .array(z.string().meta({ examples: ['2084eba6-a17b-4751-8f03-ea60f30ba19c'] }))
          .exactOptional(),
        testsuite: z
          .array(z.string().meta({ examples: ['e525fa71-035e-4620-acda-ce878524f1e7'] }))
          .exactOptional(),
      }),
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
      z.object({
        apiId: z.string(),
        apiVersionId: z.string(),
        schema: z
          .object({
            language: z
              .string()
              .meta({ examples: ['yaml'] })
              .exactOptional(),
            schema: z
              .string()
              .meta({
                examples: [
                  '{\n  "openapi": "3.0.0",\n  "info": null,\n  "version": "v1.0",\n  "title": "APi",\n  "servers": [\n    {\n      "url": "http://localhost:3000"\n    }\n  ],\n  "paths": {\n    "/user": {\n      "get": {\n        "summary": "Returns details about a particular user",\n        "operationId": "listUser",\n        "tags": [\n          "user"\n        ],\n        "parameters": [\n          {\n            "name": "id",\n            "in": "query",\n            "description": "ID of the user",\n            "required": true,\n            "schema": {\n              "type": "integer",\n              "format": "int32"\n            }\n          }\n        ],\n        "responses": {\n          "200": {\n            "description": "Details about a user by ID",\n            "headers": {\n              "x-next": {\n                "description": "A link to the next page of responses",\n                "schema": {\n                  "type": "string"\n                }\n              }\n            },\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/User\\\\\'"\n                }\n              }\n            }\n          },\n          "default": {\n            "description": "Unexpected error",\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/Error\\\\\'"\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  },\n  "components": {\n    "schemas": {\n      "User": {\n        "type": "object",\n        "required": [\n          "id",\n          "name"\n        ],\n        "properties": {\n          "id": {\n            "type": "integer",\n            "format": "int64"\n          },\n          "name": {\n            "type": "string"\n          },\n          "tag": {\n            "type": "string"\n          }\n        }\n      },\n      "Error": {\n        "type": "object",\n        "required": [\n          "code",\n          "message"\n        ],\n        "properties": {\n          "code": {\n            "type": "integer",\n            "format": "int32"\n          },\n          "message": {\n            "type": "string"\n          }\n        }\n      }\n    }\n  }\n}',
                ],
              })
              .exactOptional(),
            type: z
              .string()
              .meta({ examples: ['openapi3'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        schema: z
          .object({
            apiVersion: z
              .string()
              .meta({ examples: ['ad810c39-df60-434e-a76f-a2192cd8d81f'] })
              .exactOptional(),
            createdAt: z
              .string()
              .meta({ examples: ['2019-02-12 19:34:49'] })
              .exactOptional(),
            createdBy: z
              .string()
              .meta({ examples: ['5665'] })
              .exactOptional(),
            id: z
              .string()
              .meta({ examples: ['e3b3a0b7-34d5-4fc5-83e0-118bd9e8c822'] })
              .exactOptional(),
            language: z
              .string()
              .meta({ examples: ['yaml'] })
              .exactOptional(),
            type: z
              .string()
              .meta({ examples: ['openapi3'] })
              .exactOptional(),
            updateBy: z
              .string()
              .meta({ examples: ['5665'] })
              .exactOptional(),
            updatedAt: z
              .string()
              .meta({ examples: ['2019-02-12 19:34:49'] })
              .exactOptional(),
          })
          .exactOptional(),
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
    .input(z.object({ apiId: z.string(), apiVersionId: z.string(), schemaId: z.string() }))
    .output(
      z.object({
        schema: z
          .object({
            apiVersion: z
              .string()
              .meta({ examples: ['ad810c39-df60-434e-a76f-a2192cd8d81f'] })
              .exactOptional(),
            createdAt: z
              .string()
              .meta({ examples: ['2019-02-12 19:34:49'] })
              .exactOptional(),
            createdBy: z
              .string()
              .meta({ examples: ['5665'] })
              .exactOptional(),
            id: z
              .string()
              .meta({ examples: ['e3b3a0b7-34d5-4fc5-83e0-118bd9e8c822'] })
              .exactOptional(),
            language: z
              .string()
              .meta({ examples: ['yaml'] })
              .exactOptional(),
            type: z
              .string()
              .meta({ examples: ['openapi3'] })
              .exactOptional(),
            updateBy: z
              .string()
              .meta({ examples: ['5665'] })
              .exactOptional(),
            updatedAt: z
              .string()
              .meta({ examples: ['2019-02-12 19:34:49'] })
              .exactOptional(),
          })
          .exactOptional(),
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
      z.object({
        apiId: z.string(),
        apiVersionId: z.string(),
        schemaId: z.string(),
        schema: z
          .object({
            language: z
              .string()
              .meta({ examples: ['json'] })
              .exactOptional(),
            schema: z
              .string()
              .meta({
                examples: [
                  '{\n  "openapi": "3.0.0",\n  "info": null,\n  "version": "v1.0",\n  "title": "APi",\n  "servers": [\n    {\n      "url": "http://localhost:3000"\n    }\n  ],\n  "paths": {\n    "/user": {\n      "get": {\n        "summary": "Returns details about a particular user",\n        "operationId": "listUser",\n        "tags": [\n          "user"\n        ],\n        "parameters": [\n          {\n            "name": "id",\n            "in": "query",\n            "description": "ID of the user",\n            "required": true,\n            "schema": {\n              "type": "integer",\n              "format": "int32"\n            }\n          }\n        ],\n        "responses": {\n          "200": {\n            "description": "Details about a user by ID",\n            "headers": {\n              "x-next": {\n                "description": "A link to the next page of responses",\n                "schema": {\n                  "type": "string"\n                }\n              }\n            },\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/User\\\\\'"\n                }\n              }\n            }\n          },\n          "default": {\n            "description": "Unexpected error",\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/Error\\\\\'"\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  },\n  "components": {\n    "schemas": {\n      "User": {\n        "type": "object",\n        "required": [\n          "id",\n          "name"\n        ],\n        "properties": {\n          "id": {\n            "type": "integer",\n            "format": "int64"\n          },\n          "name": {\n            "type": "string"\n          },\n          "tag": {\n            "type": "string"\n          }\n        }\n      },\n      "Error": {\n        "type": "object",\n        "required": [\n          "code",\n          "message"\n        ],\n        "properties": {\n          "code": {\n            "type": "integer",\n            "format": "int32"\n          },\n          "message": {\n            "type": "string"\n          }\n        }\n      }\n    }\n  }\n}',
                ],
              })
              .exactOptional(),
            type: z
              .string()
              .meta({ examples: ['openapi3'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        schema: z
          .object({
            apiVersion: z
              .string()
              .meta({ examples: ['ad810c39-df60-434e-a76f-a2192cd8d81f'] })
              .exactOptional(),
            createdAt: z
              .string()
              .meta({ examples: ['2019-02-12 19:34:49'] })
              .exactOptional(),
            createdBy: z
              .string()
              .meta({ examples: ['5665'] })
              .exactOptional(),
            id: z
              .string()
              .meta({ examples: ['e3b3a0b7-34d5-4fc5-83e0-118bd9e8c822'] })
              .exactOptional(),
            language: z
              .string()
              .meta({ examples: ['yaml'] })
              .exactOptional(),
            type: z
              .string()
              .meta({ examples: ['openapi3'] })
              .exactOptional(),
            updateBy: z
              .string()
              .meta({ examples: ['5665'] })
              .exactOptional(),
            updatedAt: z
              .string()
              .meta({ examples: ['2019-02-12 19:34:49'] })
              .exactOptional(),
          })
          .exactOptional(),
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
      z.object({
        apiId: z.string(),
        apiVersionId: z.string(),
        schemaId: z.string(),
        workspace: z
          .string()
          .meta({ examples: ['{{workspaceId}}'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['My generated collection'] })
          .exactOptional(),
        relations: z
          .array(
            z.object({
              type: z
                .string()
                .meta({ examples: ['contracttest'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        collection: z
          .object({
            id: z
              .string()
              .meta({ examples: ['e6b0d46a-8722-4f42-ab86-f5f473187ddf'] })
              .exactOptional(),
            uid: z
              .string()
              .meta({ examples: ['112098-e6b0d46a-8722-4f42-ab86-f5f473187ddf'] })
              .exactOptional(),
          })
          .exactOptional(),
        relations: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['4b40f06a-5a6a-448f-bfcd-a6dbcb68da22'] })
                .exactOptional(),
              type: z
                .string()
                .meta({ examples: ['contracttest'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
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
    .input(z.object({ apiId: z.string(), apiVersionId: z.string() }))
    .output(
      z.object({
        testsuite: z
          .array(
            z.object({
              collectionId: z
                .string()
                .meta({ examples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['C test'] })
                .exactOptional(),
              updatedAt: z
                .string()
                .meta({ examples: ['2019-08-29T10:18:11.000Z'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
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
      z.object({
        apiId: z.string().meta({ examples: ['{{apiId}}'] }),
        apiVersionId: z.string().meta({ examples: ['{{apiVersionId}}'] }),
        entityType: z.string().meta({ examples: ['{{entityType}}'] }),
        entityId: z.string().meta({ examples: ['{{entityId}}'] }),
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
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
      z.object({
        collections: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['dac5eac9-148d-a32e-b76b-3edee9da28f7'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Cloud API'] })
                .exactOptional(),
              owner: z
                .string()
                .meta({ examples: ['631643'] })
                .exactOptional(),
              uid: z
                .string()
                .meta({ examples: ['631643-dac5eac9-148d-a32e-b76b-3edee9da28f7'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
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
      z.object({
        collection: z
          .object({
            info: z
              .object({
                description: z
                  .string()
                  .meta({ examples: ['This is just a sample collection.'] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ examples: ['Sample Collection {{$randomInt}}'] })
                  .exactOptional(),
                schema: z
                  .string()
                  .meta({
                    examples: [
                      'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
                    ],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            item: z
              .array(
                z.object({
                  item: z
                    .array(
                      z.object({
                        name: z
                          .string()
                          .meta({ examples: ['Sample POST Request'] })
                          .exactOptional(),
                        request: z
                          .object({
                            body: z
                              .object({
                                mode: z
                                  .string()
                                  .meta({ examples: ['raw'] })
                                  .exactOptional(),
                                raw: z
                                  .string()
                                  .meta({ examples: ['{"data": "123"}'] })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            description: z
                              .string()
                              .meta({ examples: ['This is a sample POST Request'] })
                              .exactOptional(),
                            header: z
                              .array(
                                z.object({
                                  key: z
                                    .string()
                                    .meta({ examples: ['Content-Type'] })
                                    .exactOptional(),
                                  value: z
                                    .string()
                                    .meta({ examples: ['application/json'] })
                                    .exactOptional(),
                                }),
                              )
                              .exactOptional(),
                            method: z
                              .string()
                              .meta({ examples: ['POST'] })
                              .exactOptional(),
                            url: z
                              .string()
                              .meta({ examples: ['https://postman-echo.com/post'] })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['This is a folder'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        collection: z
          .object({
            id: z
              .string()
              .meta({ examples: ['2412a72c-1d8e-491b-aced-93809c0e94e9'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Sample Collection'] })
              .exactOptional(),
            uid: z
              .string()
              .meta({ examples: ['5852-2412a72c-1d8e-491b-aced-93809c0e94e9'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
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
      z.object({
        collection_uid: z.string(),
        workspace: z
          .string()
          .meta({ examples: ['{{workspace_id}}'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Fork name'] })
          .exactOptional(),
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
    .input(
      z.object({
        destination: z
          .string()
          .meta({ examples: ['{{destination_collection_uid}}'] })
          .exactOptional(),
        source: z
          .string()
          .meta({ examples: ['{{source_collection_uid}}'] })
          .exactOptional(),
        strategy: z
          .string()
          .meta({ examples: ['deleteSource'] })
          .exactOptional(),
      }),
    ),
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
    .input(z.object({ collection_uid: z.string() }))
    .output(
      z.object({
        collection: z
          .object({
            info: z
              .object({
                _postman_id: z
                  .string()
                  .meta({ examples: ['f2e66c2e-5297-e4a5-739e-20cbb90900e3'] })
                  .exactOptional(),
                description: z
                  .string()
                  .meta({
                    examples: [
                      'This is a sample collection that makes a tiny request to Postman Echo service to get the list of request headers sent by a HTTP client.',
                    ],
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ examples: ['Sample Collection'] })
                  .exactOptional(),
                schema: z
                  .string()
                  .meta({
                    examples: [
                      'https://schema.getpostman.com/json/collection/v2.0.0/collection.json',
                    ],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            item: z
              .array(
                z.object({
                  event: z
                    .array(
                      z.object({
                        listen: z
                          .string()
                          .meta({ examples: ['test'] })
                          .exactOptional(),
                        script: z
                          .object({
                            exec: z
                              .string()
                              .meta({
                                examples: [
                                  'var responseJSON;\ntry {\n    tests["Body contains headers"] = responseBody.has("headers");\n    responseJSON = JSON.parse(responseBody);\n    tests["Header contains host"] = "host" in responseJSON.headers;\n    tests["Header contains test parameter sent as part of request header"] = "my-sample-header" in responseJSON.headers;\n}\ncatch (e) { }\n\n\n\n',
                                ],
                              })
                              .exactOptional(),
                            type: z
                              .string()
                              .meta({ examples: ['text/javascript'] })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({ examples: ['82ee981b-e19f-962a-401e-ea34ebfb4848'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['Request Headers'] })
                    .exactOptional(),
                  request: z
                    .object({
                      body: z
                        .object({
                          formdata: z.array(z.any()).exactOptional(),
                          mode: z
                            .string()
                            .meta({ examples: ['formdata'] })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      description: z
                        .string()
                        .meta({ examples: [''] })
                        .exactOptional(),
                      header: z
                        .array(
                          z.object({
                            description: z
                              .string()
                              .meta({ examples: [''] })
                              .exactOptional(),
                            key: z
                              .string()
                              .meta({ examples: ['my-sample-header'] })
                              .exactOptional(),
                            value: z
                              .string()
                              .meta({ examples: ['Lorem ipsum dolor sit amet'] })
                              .exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      method: z
                        .string()
                        .meta({ examples: ['GET'] })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({ examples: ['https://echo.getpostman.com/headers'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  response: z.array(z.any()).exactOptional(),
                }),
              )
              .exactOptional(),
            variables: z.array(z.any()).exactOptional(),
          })
          .exactOptional(),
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
      z.object({
        collection_uid: z.string(),
        collection: z
          .object({
            info: z
              .object({
                _postman_id: z
                  .string()
                  .meta({ examples: ['174bad7c-07e3-45f3-914f-36cf84e5586f'] })
                  .exactOptional(),
                description: z
                  .string()
                  .meta({ examples: ['This is just a sample collection.'] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ examples: ['Sample Collection {{$randomInt}}'] })
                  .exactOptional(),
                schema: z
                  .string()
                  .meta({
                    examples: [
                      'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
                    ],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            item: z
              .array(
                z.object({
                  item: z
                    .array(
                      z.object({
                        name: z
                          .string()
                          .meta({ examples: ['Sample POST Request'] })
                          .exactOptional(),
                        request: z
                          .object({
                            body: z
                              .object({
                                mode: z
                                  .string()
                                  .meta({ examples: ['raw'] })
                                  .exactOptional(),
                                raw: z
                                  .string()
                                  .meta({ examples: ['{"data": "123"}'] })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            description: z
                              .string()
                              .meta({ examples: ['This is a sample POST Request'] })
                              .exactOptional(),
                            header: z
                              .array(
                                z.object({
                                  key: z
                                    .string()
                                    .meta({ examples: ['Content-Type'] })
                                    .exactOptional(),
                                  value: z
                                    .string()
                                    .meta({ examples: ['application/json'] })
                                    .exactOptional(),
                                }),
                              )
                              .exactOptional(),
                            method: z
                              .string()
                              .meta({ examples: ['POST'] })
                              .exactOptional(),
                            url: z
                              .string()
                              .meta({ examples: ['https://postman-echo.com/post'] })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['This is a folder'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        collection: z
          .object({
            id: z
              .string()
              .meta({ examples: ['1d3daef4-2037-4584-ab86-bafd8c8f8a55'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Sample Collection'] })
              .exactOptional(),
            uid: z
              .string()
              .meta({ examples: ['5852-1d3daef4-2037-4584-ab86-bafd8c8f8a55'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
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
    .input(z.object({ collection_uid: z.string() }))
    .output(
      z.object({
        collection: z
          .object({
            id: z
              .string()
              .meta({ examples: ['a14c6da7-afba-4a84-bf22-4febbaaced6c'] })
              .exactOptional(),
            uid: z
              .string()
              .meta({ examples: ['5852-a14c6da7-afba-4a84-bf22-4febbaaced6c'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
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
      z.object({
        environments: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['357668d2-84f1-2264-438b-113095359f80'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Postman Cloud API'] })
                .exactOptional(),
              owner: z
                .string()
                .meta({ examples: ['631643'] })
                .exactOptional(),
              uid: z
                .string()
                .meta({ examples: ['631643-357668d2-84f1-2264-438b-113095359f80'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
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
      z.object({
        environment: z
          .object({
            name: z
              .string()
              .meta({ examples: ['Sample Environment Name (required)'] })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  key: z
                    .string()
                    .meta({ examples: ['variable_name_1'] })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({ examples: ['The value of the variable'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        environment: z
          .object({
            id: z
              .string()
              .meta({ examples: ['f158266e-306b-4702-a2b9-e4ede7878b7a'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Sample Environment Name (required)'] })
              .exactOptional(),
            uid: z
              .string()
              .meta({ examples: ['5665-f158266e-306b-4702-a2b9-e4ede7878b7a'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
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
    .input(z.object({ environment_uid: z.string() }))
    .output(
      z.object({
        environment: z
          .object({
            id: z
              .string()
              .meta({ examples: ['84a119b6-f4b1-9120-5f11-a73b17818d70'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Postman Cloud API.template'] })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  enabled: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  hovered: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  key: z
                    .string()
                    .meta({ examples: ['postman_api_key'] })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({ examples: ['text'] })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({ examples: [''] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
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
      z.object({
        environment_uid: z.string(),
        environment: z
          .object({
            name: z
              .string()
              .meta({ examples: ['New Name'] })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  key: z
                    .string()
                    .meta({ examples: ['name'] })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({ examples: ['Bruce Wayne'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        environment: z
          .object({
            id: z
              .string()
              .meta({ examples: ['357668d2-84f1-2264-438b-113095359f80'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['New Name'] })
              .exactOptional(),
            uid: z
              .string()
              .meta({ examples: ['631643-357668d2-84f1-2264-438b-113095359f80'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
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
    .input(z.object({ environment_uid: z.string() }))
    .output(
      z.object({
        environment: z
          .object({
            id: z
              .string()
              .meta({ examples: ['4dfb28a4-9a6c-4ce4-b31a-17c26a8b2cce'] })
              .exactOptional(),
            uid: z
              .string()
              .meta({ examples: ['5852-4dfb28a4-9a6c-4ce4-b31a-17c26a8b2cce'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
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
      z.object({
        collections: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['b31be584-1b1e-4444-b581-761edf88fe77'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Swagger Petstore'] })
                .exactOptional(),
              uid: z
                .string()
                .meta({ examples: ['2282-b31be584-1b1e-4444-b581-761edf88fe77'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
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
      z.object({
        input: z
          .object({
            info: z
              .object({
                license: z
                  .object({
                    name: z
                      .string()
                      .meta({ examples: ['MIT'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                title: z
                  .string()
                  .meta({ examples: ['Swagger Petstore'] })
                  .exactOptional(),
                version: z
                  .string()
                  .meta({ examples: ['1.0.0'] })
                  .exactOptional(),
              })
              .exactOptional(),
            openapi: z
              .string()
              .meta({ examples: ['3.0.0'] })
              .exactOptional(),
            paths: z
              .object({
                '/pets': z
                  .object({
                    get: z
                      .object({
                        operationId: z
                          .string()
                          .meta({ examples: ['listPets'] })
                          .exactOptional(),
                        parameters: z
                          .array(
                            z.object({
                              description: z
                                .string()
                                .meta({ examples: ['limit'] })
                                .exactOptional(),
                              in: z
                                .string()
                                .meta({ examples: ['query'] })
                                .exactOptional(),
                              name: z
                                .string()
                                .meta({ examples: ['limit'] })
                                .exactOptional(),
                              required: z
                                .boolean()
                                .meta({ examples: [false] })
                                .exactOptional(),
                              schema: z
                                .object({
                                  format: z
                                    .string()
                                    .meta({ examples: ['int32'] })
                                    .exactOptional(),
                                  type: z
                                    .string()
                                    .meta({ examples: ['integer'] })
                                    .exactOptional(),
                                })
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        responses: z
                          .object({
                            default: z
                              .object({
                                content: z
                                  .object({
                                    'application/json': z
                                      .object({
                                        schema: z
                                          .object({
                                            properties: z
                                              .object({
                                                code: z
                                                  .object({
                                                    format: z
                                                      .string()
                                                      .meta({ examples: ['int32'] })
                                                      .exactOptional(),
                                                    type: z
                                                      .string()
                                                      .meta({ examples: ['integer'] })
                                                      .exactOptional(),
                                                  })
                                                  .exactOptional(),
                                                message: z
                                                  .object({
                                                    type: z
                                                      .string()
                                                      .meta({ examples: ['string'] })
                                                      .exactOptional(),
                                                  })
                                                  .exactOptional(),
                                              })
                                              .exactOptional(),
                                            required: z
                                              .array(z.string().meta({ examples: ['code'] }))
                                              .exactOptional(),
                                          })
                                          .exactOptional(),
                                      })
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                                description: z
                                  .string()
                                  .meta({ examples: ['unexpected error'] })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        summary: z
                          .string()
                          .meta({ examples: ['List all pets'] })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            servers: z
              .array(
                z.object({
                  url: z
                    .string()
                    .meta({ examples: ['http://petstore.swagger.io/v1'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['json'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        collections: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['b31be584-1b1e-4444-b581-761edf88fe77'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Swagger Petstore'] })
                .exactOptional(),
              uid: z
                .string()
                .meta({ examples: ['2282-b31be584-1b1e-4444-b581-761edf88fe77'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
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
      z.object({
        operations: z
          .array(
            z.object({
              limit: z
                .number()
                .meta({ examples: [1000000] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['mock_usage'] })
                .exactOptional(),
              overage: z
                .number()
                .meta({ examples: [0] })
                .exactOptional(),
              usage: z
                .number()
                .meta({ examples: [2382] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        user: z
          .object({
            avatar: z
              .string()
              .meta({
                examples: ['https://www.gravatar.com/avatar/e1f3994f2632af3d1c8c2dcc168a10e6'],
              })
              .exactOptional(),
            email: z
              .string()
              .meta({ examples: ['janedoe@example.com'] })
              .exactOptional(),
            fullName: z
              .string()
              .meta({ examples: ['Jane Doe'] })
              .exactOptional(),
            id: z
              .string()
              .meta({ examples: ['631643'] })
              .exactOptional(),
            isPublic: z
              .boolean()
              .meta({ examples: [false] })
              .exactOptional(),
            username: z
              .string()
              .meta({ examples: ['janedoe'] })
              .exactOptional(),
          })
          .exactOptional(),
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
      z.object({
        mocks: z
          .array(
            z.object({
              collection: z
                .string()
                .meta({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] })
                .exactOptional(),
              environment: z
                .string()
                .meta({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] })
                .exactOptional(),
              mockUrl: z
                .string()
                .meta({ examples: ['https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io'] })
                .exactOptional(),
              owner: z
                .string()
                .meta({ examples: ['1679925'] })
                .exactOptional(),
              uid: z
                .string()
                .meta({ examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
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
    .input(
      z.object({
        mock: z
          .object({
            collection: z
              .string()
              .meta({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] })
              .exactOptional(),
            environment: z
              .string()
              .meta({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        mock: z
          .object({
            collection: z
              .string()
              .meta({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] })
              .exactOptional(),
            environment: z
              .string()
              .meta({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] })
              .exactOptional(),
            id: z
              .string()
              .meta({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] })
              .exactOptional(),
            mockUrl: z
              .string()
              .meta({ examples: ['https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io'] })
              .exactOptional(),
            owner: z
              .string()
              .meta({ examples: ['1679925'] })
              .exactOptional(),
            uid: z
              .string()
              .meta({ examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'] })
              .exactOptional(),
          })
          .exactOptional(),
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
    .input(z.object({ mock_uid: z.string() }))
    .output(
      z.object({
        mock: z
          .object({
            collection: z
              .string()
              .meta({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] })
              .exactOptional(),
            environment: z
              .string()
              .meta({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] })
              .exactOptional(),
            id: z
              .string()
              .meta({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] })
              .exactOptional(),
            mockUrl: z
              .string()
              .meta({ examples: ['https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io'] })
              .exactOptional(),
            owner: z
              .string()
              .meta({ examples: ['1679925'] })
              .exactOptional(),
            uid: z
              .string()
              .meta({ examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'] })
              .exactOptional(),
          })
          .exactOptional(),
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
      z.object({
        mock_uid: z.string(),
        mock: z
          .object({
            description: z
              .string()
              .meta({ examples: ['example describing update mock description'] })
              .exactOptional(),
            environment: z
              .string()
              .meta({ examples: ['11582779-ac1b6608-deb7-4c05-9d48-ee775aabfc19'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['My Mock Server'] })
              .exactOptional(),
            private: z
              .boolean()
              .meta({ examples: [false] })
              .exactOptional(),
            versionTag: z
              .string()
              .meta({ examples: ['abf07d3d-f8ec-47d4-8015-9fe83078b4ec'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        mock: z
          .object({
            collection: z
              .string()
              .meta({ examples: ['11582779-fd6797e2-de6b-4699-975c-85290e4c2499'] })
              .exactOptional(),
            config: z
              .object({
                headers: z.array(z.any()).exactOptional(),
                matchBody: z
                  .boolean()
                  .meta({ examples: [false] })
                  .exactOptional(),
                matchQueryParams: z
                  .boolean()
                  .meta({ examples: [true] })
                  .exactOptional(),
                matchWildcards: z
                  .boolean()
                  .meta({ examples: [true] })
                  .exactOptional(),
              })
              .exactOptional(),
            environment: z
              .string()
              .meta({ examples: ['11582779-ac1b6608-deb7-4c05-9d48-ee775aabfc19'] })
              .exactOptional(),
            id: z
              .string()
              .meta({ examples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'] })
              .exactOptional(),
            mockUrl: z
              .string()
              .meta({ examples: ['https://06040138-dd6b-4cce-9a02-7e1c1ab59723.mock.pstmn.io'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['My Mock Server'] })
              .exactOptional(),
            owner: z
              .string()
              .meta({ examples: ['11582779'] })
              .exactOptional(),
            uid: z
              .string()
              .meta({ examples: ['11582779-06040138-dd6b-4cce-9a02-7e1c1ab59723'] })
              .exactOptional(),
          })
          .exactOptional(),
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
    .input(z.object({ mock_uid: z.string() }))
    .output(
      z.object({
        mock: z
          .object({
            id: z
              .string()
              .meta({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] })
              .exactOptional(),
            uid: z
              .string()
              .meta({ examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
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
    .input(z.object({ mock_uid: z.string() }))
    .output(
      z.object({
        mock: z
          .object({
            id: z
              .string()
              .meta({ examples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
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
    .input(z.object({ mock_uid: z.string() }))
    .output(
      z.object({
        mock: z
          .object({
            id: z
              .string()
              .meta({ examples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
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
      z.object({
        monitors: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['1e6b6c77-2031-42d0-9948-76d7251b2dd1'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Batman & Sherlock Holmes Monitor'] })
                .exactOptional(),
              owner: z
                .string()
                .meta({ examples: ['5852'] })
                .exactOptional(),
              uid: z
                .string()
                .meta({ examples: ['5852-1e6b6c77-2031-42d0-9948-76d7251b2dd1'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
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
      z.object({
        monitor: z
          .object({
            collection: z
              .string()
              .meta({ examples: ['5852-8d05dd85-222c-1452-553b-e76a531b71ed'] })
              .exactOptional(),
            environment: z
              .string()
              .meta({ examples: ['5852-8a4c21ea-2a36-40d1-a82d-d717fac9d6ef'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['This is a Monitor Name'] })
              .exactOptional(),
            schedule: z
              .object({
                cron: z
                  .string()
                  .meta({ examples: ['0 0 * * *'] })
                  .exactOptional(),
                timezone: z
                  .string()
                  .meta({ examples: ['Asia/Kolkata'] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        monitor: z
          .object({
            id: z
              .string()
              .meta({ examples: ['1e6b6dfd-7ba4-4590-9ee1-5948102d7797'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Monitor Name'] })
              .exactOptional(),
            uid: z
              .string()
              .meta({ examples: ['5852-1e6b6dfd-7ba4-4590-9ee1-5948102d7797'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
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
    .input(z.object({ monitor_uid: z.string() }))
    .output(
      z.object({
        monitor: z
          .object({
            collectionUid: z
              .string()
              .meta({ examples: ['5852-8d05dd85-222c-1452-553b-e76a531b71ed'] })
              .exactOptional(),
            distribution: z.array(z.any()).exactOptional(),
            environmentUid: z
              .string()
              .meta({ examples: ['5851-8d05dd85-222c-1452-553b-e76a531b71ed'] })
              .exactOptional(),
            id: z
              .string()
              .meta({ examples: ['1e6b6cc1-c760-48e0-968f-4bfaeeae9af1'] })
              .exactOptional(),
            lastRun: z
              .object({
                finishedAt: z
                  .string()
                  .meta({ examples: ['2020-03-25T15:45:31.340Z'] })
                  .exactOptional(),
                startedAt: z
                  .string()
                  .meta({ examples: ['2020-03-25T15:45:29.218Z'] })
                  .exactOptional(),
                stats: z
                  .object({
                    assertions: z
                      .object({
                        failed: z
                          .number()
                          .meta({ examples: [1] })
                          .exactOptional(),
                        total: z
                          .number()
                          .meta({ examples: [8] })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    requests: z
                      .object({
                        total: z
                          .number()
                          .meta({ examples: [4] })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
                status: z
                  .string()
                  .meta({ examples: ['failed'] })
                  .exactOptional(),
              })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Postman Echo Monitor'] })
              .exactOptional(),
            notifications: z
              .object({
                onError: z
                  .array(
                    z.object({
                      email: z
                        .string()
                        .meta({ examples: ['john.appleseed@example.com'] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                onFailure: z
                  .array(
                    z.object({
                      email: z
                        .string()
                        .meta({ examples: ['john.appleseed@example.com'] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            options: z
              .object({
                followRedirects: z
                  .boolean()
                  .meta({ examples: [true] })
                  .exactOptional(),
                requestDelay: z
                  .number()
                  .meta({ examples: [0] })
                  .exactOptional(),
                requestTimeout: z
                  .number()
                  .meta({ examples: [3000] })
                  .exactOptional(),
                strictSSL: z
                  .boolean()
                  .meta({ examples: [true] })
                  .exactOptional(),
              })
              .exactOptional(),
            owner: z
              .string()
              .meta({ examples: ['5852'] })
              .exactOptional(),
            schedule: z
              .object({
                cron: z
                  .string()
                  .meta({ examples: ['0 0 * * * *'] })
                  .exactOptional(),
                nextRun: z
                  .string()
                  .meta({ examples: ['2016-11-30T09:30:00.000Z'] })
                  .exactOptional(),
                timezone: z
                  .string()
                  .meta({ examples: ['Asia/Calcutta'] })
                  .exactOptional(),
              })
              .exactOptional(),
            uid: z
              .string()
              .meta({ examples: ['5852-1e6b6cc1-c760-48e0-968f-4bfaeeae9af1'] })
              .exactOptional(),
          })
          .exactOptional(),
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
      z.object({
        monitor_uid: z.string(),
        monitor: z
          .object({
            name: z
              .string()
              .meta({ examples: ['Updated Monitor Name'] })
              .exactOptional(),
            schedule: z
              .object({
                cron: z
                  .string()
                  .meta({ examples: ['*/5 * * * *'] })
                  .exactOptional(),
                timezone: z
                  .string()
                  .meta({ examples: ['America/Chicago'] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        monitor: z
          .object({
            id: z
              .string()
              .meta({ examples: ['1e6b6e2a-c2ad-4090-b750-0df4e6624352'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Updated Monitor Name'] })
              .exactOptional(),
            uid: z
              .string()
              .meta({ examples: ['5852-1e6b6e2a-c2ad-4090-b750-0df4e6624352'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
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
    .input(z.object({ monitor_uid: z.string() }))
    .output(
      z.object({
        monitor: z
          .object({
            id: z
              .string()
              .meta({ examples: ['1e6b8957-35f9-42a0-8d2f-f03d7085b3d2'] })
              .exactOptional(),
            uid: z
              .string()
              .meta({ examples: ['5852-1e6b8957-35f9-42a0-8d2f-f03d7085b3d2'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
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
    .input(z.object({ monitor_uid: z.string() }))
    .output(
      z.object({
        run: z
          .object({
            executions: z
              .array(
                z.object({
                  id: z
                    .number()
                    .meta({ examples: [1] })
                    .exactOptional(),
                  item: z
                    .object({
                      id: z
                        .string()
                        .meta({ examples: ['b5e8d7dd-909c-4ba7-aef4-8609bc50b586'] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['Sample POST Request'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  request: z
                    .object({
                      body: z
                        .object({
                          contentLength: z
                            .number()
                            .meta({ examples: [18] })
                            .exactOptional(),
                          mode: z
                            .string()
                            .meta({ examples: ['raw'] })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      headers: z
                        .object({
                          accept: z
                            .string()
                            .meta({ examples: ['*/*'] })
                            .exactOptional(),
                          'accept-encoding': z
                            .string()
                            .meta({ examples: ['gzip, deflate'] })
                            .exactOptional(),
                          'content-length': z
                            .number()
                            .meta({ examples: [18] })
                            .exactOptional(),
                          'content-type': z
                            .string()
                            .meta({ examples: ['application/json'] })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      method: z
                        .string()
                        .meta({ examples: ['POST'] })
                        .exactOptional(),
                      timestamp: z
                        .string()
                        .meta({ examples: ['2016-12-04T14:30:26.025Z'] })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({ examples: ['echo.getpostman.com/post'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  response: z
                    .object({
                      body: z
                        .object({
                          contentLength: z
                            .number()
                            .meta({ examples: [298] })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      code: z
                        .number()
                        .meta({ examples: [200] })
                        .exactOptional(),
                      headers: z
                        .object({
                          connection: z
                            .string()
                            .meta({ examples: ['keep-alive'] })
                            .exactOptional(),
                          'content-encoding': z
                            .string()
                            .meta({ examples: ['gzip'] })
                            .exactOptional(),
                          'content-type': z
                            .string()
                            .meta({ examples: ['application/json'] })
                            .exactOptional(),
                          date: z
                            .string()
                            .meta({ examples: ['Sun, 04 Dec 2016 14:30:26 GMT'] })
                            .exactOptional(),
                          'transfer-encoding': z
                            .string()
                            .meta({ examples: ['chunked'] })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      responseSize: z
                        .number()
                        .meta({ examples: [298] })
                        .exactOptional(),
                      responseTime: z
                        .number()
                        .meta({ examples: [26] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            failures: z
              .array(
                z.object({
                  assertion: z
                    .object({
                      'Status code is 400': z
                        .boolean()
                        .meta({ examples: [false] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  executionId: z
                    .number()
                    .meta({ examples: [2] })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({ examples: ["Expected 'Status code is 400' to be truthy"] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['AssertionError'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            info: z
              .object({
                collectionUid: z
                  .string()
                  .meta({ examples: ['5852-1d3daef4-2037-4584-ab86-bafd8c8f8a55'] })
                  .exactOptional(),
                finishedAt: z
                  .string()
                  .meta({ examples: ['2016-12-04T14:30:26.000Z'] })
                  .exactOptional(),
                jobId: z
                  .string()
                  .meta({ examples: ['1e6ba2e3-1aaf-4c10-bd5f-905943284b2a'] })
                  .exactOptional(),
                monitorId: z
                  .string()
                  .meta({ examples: ['1e6b8970-fd13-4480-b011-b3b3e3cd271d'] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ examples: ['Sample Collection monitor 1 #56'] })
                  .exactOptional(),
                startedAt: z
                  .string()
                  .meta({ examples: ['2016-12-04T14:30:25.000Z'] })
                  .exactOptional(),
                status: z
                  .string()
                  .meta({ examples: ['failed'] })
                  .exactOptional(),
              })
              .exactOptional(),
            stats: z
              .object({
                assertions: z
                  .object({
                    failed: z
                      .number()
                      .meta({ examples: [1] })
                      .exactOptional(),
                    total: z
                      .number()
                      .meta({ examples: [1] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                requests: z
                  .object({
                    failed: z
                      .number()
                      .meta({ examples: [1] })
                      .exactOptional(),
                    total: z
                      .number()
                      .meta({ examples: [3] })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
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
      z.object({
        workspace: z
          .string()
          .meta({ examples: ['{{workspace_id}}'] })
          .exactOptional(),
        webhook: z
          .object({
            collection: z
              .string()
              .meta({ examples: ['{{collection_id}}'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['{{webhook_name}}'] })
              .exactOptional(),
          })
          .exactOptional(),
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
      z.object({
        workspaces: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['4e6d34c2-cfdb-4b33-8868-12a875bebda3'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['My Workspace'] })
                .exactOptional(),
              type: z
                .string()
                .meta({ examples: ['personal'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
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
      z.object({
        workspace: z
          .object({
            collections: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['Straw hats'] })
                    .exactOptional(),
                  uid: z
                    .string()
                    .meta({ examples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            description: z
              .string()
              .meta({ examples: ['Some description'] })
              .exactOptional(),
            environments: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['env'] })
                    .exactOptional(),
                  uid: z
                    .string()
                    .meta({ examples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            mocks: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            monitors: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['New Workspace'] })
              .exactOptional(),
            type: z
              .string()
              .meta({ examples: ['personal'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        workspace: z
          .object({
            id: z
              .string()
              .meta({ examples: ['cfbcd9bf-cc8b-4d6f-b8ef-440a3e49e29f'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['New Workspace'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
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
    .input(z.object({ workspace_id: z.string() }))
    .output(
      z.object({
        workspace: z
          .object({
            collections: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['7c31b469-bd43-4411-9283-6d397855ee0e'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['Mock demo - collection'] })
                    .exactOptional(),
                  uid: z
                    .string()
                    .meta({ examples: ['1234-7c31b469-bd43-4411-9283-6d397855ee0e'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            description: z
              .string()
              .meta({ examples: ['Demos.'] })
              .exactOptional(),
            environments: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['423fd955-a9c8-47cd-9ab0-09a6a575c4be'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['Mock demo - CNX'] })
                    .exactOptional(),
                  uid: z
                    .string()
                    .meta({ examples: ['1234-423fd955-a9c8-47cd-9ab0-09a6a575c4be'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            id: z
              .string()
              .meta({ examples: ['f8801e9e-03a4-4c7b-b31e-5db5cd771696'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Demo workspace'] })
              .exactOptional(),
            type: z
              .string()
              .meta({ examples: ['personal'] })
              .exactOptional(),
          })
          .exactOptional(),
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
      z.object({
        workspace_id: z.string(),
        workspace: z
          .object({
            collections: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['Straw hats'] })
                    .exactOptional(),
                  uid: z
                    .string()
                    .meta({ examples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            description: z
              .string()
              .meta({ examples: ['Some description'] })
              .exactOptional(),
            environments: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['env'] })
                    .exactOptional(),
                  uid: z
                    .string()
                    .meta({ examples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            mocks: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            monitors: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['New Workspace updated'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        workspace: z
          .object({
            id: z
              .string()
              .meta({ examples: ['cfbcd9bf-cc8b-4d6f-b8ef-440a3e49e29f'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['New Workspace'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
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
    .input(z.object({ workspace_id: z.string() }))
    .output(
      z.object({
        workspace: z
          .object({
            id: z
              .string()
              .meta({ examples: ['{{workspace_id}}'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
}
