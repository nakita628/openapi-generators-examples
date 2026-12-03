import { os } from '@orpc/server'
import * as z from 'zod'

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
  )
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
  )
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
  )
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
                      examples: ['https://4ccd755f-2c80-481b-a262-49b55e12f5e1.mock-beta.pstmn.io'],
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
