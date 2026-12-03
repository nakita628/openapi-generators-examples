import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      workspace: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{workspaceId}}'] }))),
      since: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{since}}'] }))),
      until: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{until}}'] }))),
      createdBy: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{createdBy}}'] }))),
      updatedBy: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{updatedBy}}'] }))),
      isPublic: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{isPublic}}'] }))),
      name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{name}}'] }))),
      summary: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{summary}}'] }))),
      description: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{description}}'] }))),
      sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{sort}}'] }))),
      direction: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{direction}}'] }))),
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
    v.object({
      workspace: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{workspaceId}}'] }))),
      api: v.optional(
        v.partial(
          v.object({
            description: v.pipe(v.string(), v.metadata({ examples: ['This is description.'] })),
            name: v.pipe(v.string(), v.metadata({ examples: ['Sync Service API'] })),
            summary: v.pipe(
              v.string(),
              v.metadata({ examples: ['This is supposed to be a short summary.'] }),
            ),
          }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        api: v.partial(
          v.object({
            createdAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
            createdBy: v.pipe(v.string(), v.metadata({ examples: ['5665'] })),
            description: v.pipe(
              v.string(),
              v.metadata({ examples: ['This is supposed to handle markdown *descriptions*.'] }),
            ),
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['387c2863-6ee3-4a56-8210-225f774edade'] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['Sync API'] })),
            summary: v.pipe(v.string(), v.metadata({ examples: ['This is a summary'] })),
            updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
          }),
        ),
      }),
    ),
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
  .input(v.object({ apiId: v.string() }))
  .output(
    v.partial(
      v.object({
        api: v.partial(
          v.object({
            createdAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
            createdBy: v.pipe(v.string(), v.metadata({ examples: ['5665'] })),
            description: v.pipe(
              v.string(),
              v.metadata({ examples: ['This is a description.This is a description.'] }),
            ),
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['387c2863-6ee3-4a56-8210-225f774edade'] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['Sync API'] })),
            summary: v.pipe(v.string(), v.metadata({ examples: ['This is a summary'] })),
            updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
          }),
        ),
      }),
    ),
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
    v.object({
      apiId: v.string(),
      api: v.optional(
        v.partial(
          v.object({
            description: v.pipe(
              v.string(),
              v.metadata({ examples: ['This is an updated Description'] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['New name'] })),
          }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        api: v.partial(
          v.object({
            createdAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
            createdBy: v.pipe(v.string(), v.metadata({ examples: ['5665'] })),
            description: v.pipe(v.string(), v.metadata({ examples: ['This is a description.'] })),
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['387c2863-6ee3-4a56-8210-225f774edade'] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['Sync API'] })),
            summary: v.pipe(v.string(), v.metadata({ examples: ['This is a summary'] })),
            updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
          }),
        ),
      }),
    ),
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
  .input(v.object({ apiId: v.string() }))
  .output(
    v.partial(
      v.object({
        api: v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['387c2863-6ee3-4a56-8210-225f774edade'] }),
            ),
          }),
        ),
      }),
    ),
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
  .input(v.object({ apiId: v.string() }))
  .output(
    v.partial(
      v.object({
        versions: v.array(
          v.partial(
            v.object({
              createdAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
              createdBy: v.pipe(v.string(), v.metadata({ examples: ['5665'] })),
              description: v.pipe(v.string(), v.metadata({ examples: ['Description'] })),
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['024660a6-c837-46ca-91d8-7e8dd7c669de'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['0.1'] })),
              summary: v.pipe(v.string(), v.metadata({ examples: ['Summary'] })),
              updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
            }),
          ),
        ),
      }),
    ),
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
    v.object({
      apiId: v.string(),
      version: v.optional(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.metadata({ examples: ['1.0'] })),
            source: v.partial(
              v.object({
                id: v.pipe(v.string(), v.metadata({ examples: ['{{apiVersionId}}'] })),
                relations: v.partial(
                  v.object({
                    documentation: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    mock: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    monitor: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                  }),
                ),
                schema: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              }),
            ),
          }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        version: v.partial(
          v.object({
            api: v.pipe(
              v.string(),
              v.metadata({ examples: ['2b95d07c-8379-4bd1-924f-e7e1af185284'] }),
            ),
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['d71cf403-c549-4c7c-9dc6-a6a105acf67c'] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['1.0'] })),
          }),
        ),
      }),
    ),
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
  .input(v.object({ apiId: v.string(), apiVersionId: v.string() }))
  .output(
    v.partial(
      v.object({
        version: v.partial(
          v.object({
            api: v.pipe(
              v.string(),
              v.metadata({ examples: ['06e41ca3-8bea-4bc5-a726-70338b9f1940'] }),
            ),
            createdAt: v.pipe(v.string(), v.metadata({ examples: ['2019-07-21T16:31:15.000Z'] })),
            createdBy: v.pipe(v.string(), v.metadata({ examples: ['5665'] })),
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['03c17f53-7e2e-427d-b55a-006b244f29ff'] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['0.1'] })),
            schema: v.array(
              v.pipe(
                v.string(),
                v.metadata({ examples: ['3484cd1e-e00d-4c39-aea4-539663afe898'] }),
              ),
            ),
            updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-07-21T16:31:15.000Z'] })),
            updatedBy: v.pipe(v.string(), v.metadata({ examples: ['5665'] })),
          }),
        ),
      }),
    ),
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
    v.object({
      apiId: v.string(),
      apiVersionId: v.string(),
      version: v.optional(
        v.partial(v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['2.0'] })) })),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        version: v.partial(
          v.object({
            api: v.pipe(
              v.string(),
              v.metadata({ examples: ['2b95d07c-8379-4bd1-924f-e7e1af185284'] }),
            ),
            createdAt: v.pipe(v.string(), v.metadata({ examples: ['2019-07-26T11:24:15.000Z'] })),
            createdBy: v.pipe(v.string(), v.metadata({ examples: ['12'] })),
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['d71cf403-c549-4c7c-9dc6-a6a105acf67c'] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['2.0'] })),
            updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-08-09T09:27:36.000Z'] })),
            updatedBy: v.pipe(v.string(), v.metadata({ examples: ['5665'] })),
          }),
        ),
      }),
    ),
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
  .input(v.object({ apiId: v.string(), apiVersionId: v.string() }))
  .output(
    v.partial(
      v.object({
        version: v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['03c17f53-7e2e-427d-b55a-006b244f29ff'] }),
            ),
          }),
        ),
      }),
    ),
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
  .input(v.object({ apiId: v.string(), apiVersionId: v.string() }))
  .output(
    v.partial(
      v.object({
        contracttest: v.array(
          v.partial(
            v.object({
              collectionId: v.pipe(
                v.string(),
                v.metadata({ examples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'] }),
              ),
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['C test'] })),
              updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-08-29T10:18:11.000Z'] })),
            }),
          ),
        ),
      }),
    ),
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
  .input(v.object({ apiId: v.string(), apiVersionId: v.string() }))
  .output(
    v.partial(
      v.object({
        documentation: v.array(
          v.partial(
            v.object({
              collectionId: v.pipe(
                v.string(),
                v.metadata({ examples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'] }),
              ),
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['C test'] })),
              updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-08-29T10:18:11.000Z'] })),
            }),
          ),
        ),
      }),
    ),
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
  .input(v.object({ apiId: v.string(), apiVersionId: v.string() }))
  .output(
    v.partial(
      v.object({
        environment: v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['C test'] })),
              updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-08-29T10:18:11.000Z'] })),
            }),
          ),
        ),
      }),
    ),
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
  .input(v.object({ apiId: v.string(), apiVersionId: v.string() }))
  .output(
    v.partial(
      v.object({
        integrationtest: v.array(
          v.partial(
            v.object({
              collectionId: v.pipe(
                v.string(),
                v.metadata({ examples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'] }),
              ),
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['C test'] })),
              updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-08-29T10:18:11.000Z'] })),
            }),
          ),
        ),
      }),
    ),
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
  .input(v.object({ apiId: v.string(), apiVersionId: v.string() }))
  .output(
    v.partial(
      v.object({
        monitor: v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] }),
              ),
              monitorId: v.pipe(
                v.string(),
                v.metadata({ examples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['C test'] })),
              updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-08-29T10:18:11.000Z'] })),
            }),
          ),
        ),
      }),
    ),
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
  .input(v.object({ apiId: v.string(), apiVersionId: v.string() }))
  .output(
    v.partial(
      v.object({
        relations: v.partial(
          v.object({
            contracttest: v.partial(
              v.object({
                '2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2': v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['C test'] })),
                    updatedAt: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['2019-08-29T10:18:11.000Z'] }),
                    ),
                  }),
                ),
              }),
            ),
            integrationtest: v.partial(
              v.object({
                '521b0486-ab91-4d3a-9189-43c9380a0533': v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['521b0486-ab91-4d3a-9189-43c9380a0533'] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['C1'] })),
                    updatedAt: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['2019-08-29T11:40:39.000Z'] }),
                    ),
                  }),
                ),
                'a236b715-e682-460b-97b6-c1db24f7612e': v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['a236b715-e682-460b-97b6-c1db24f7612e'] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['C test'] })),
                    updatedAt: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['2019-08-29T10:18:11.000Z'] }),
                    ),
                  }),
                ),
              }),
            ),
            mock: v.partial(
              v.object({
                '4ccd755f-2c80-481b-a262-49b55e12f5e1': v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['4ccd755f-2c80-481b-a262-49b55e12f5e1'] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['Mock'] })),
                    updatedAt: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['2019-08-20T10:18:13.000Z'] }),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'https://4ccd755f-2c80-481b-a262-49b55e12f5e1.mock-beta.pstmn.io',
                        ],
                      }),
                    ),
                  }),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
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
    v.object({
      apiId: v.string(),
      apiVersionId: v.string(),
      contracttest: v.optional(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['collection-uid-1'] }))),
      ),
      documentation: v.optional(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['collection-uid-3'] }))),
      ),
      mock: v.optional(v.array(v.pipe(v.string(), v.metadata({ examples: ['mock-uid-1'] })))),
      testsuite: v.optional(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['collection-uid-1'] }))),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        contracttest: v.array(
          v.pipe(v.string(), v.metadata({ examples: ['5bcece87-ca4b-4e75-a967-2a6845626164'] })),
        ),
        documentation: v.array(
          v.pipe(v.string(), v.metadata({ examples: ['2084eba6-a17b-4751-8f03-ea60f30ba19c'] })),
        ),
        testsuite: v.array(
          v.pipe(v.string(), v.metadata({ examples: ['e525fa71-035e-4620-acda-ce878524f1e7'] })),
        ),
      }),
    ),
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
    v.object({
      apiId: v.string(),
      apiVersionId: v.string(),
      schema: v.optional(
        v.partial(
          v.object({
            language: v.pipe(v.string(), v.metadata({ examples: ['yaml'] })),
            schema: v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  '{\n  "openapi": "3.0.0",\n  "info": null,\n  "version": "v1.0",\n  "title": "APi",\n  "servers": [\n    {\n      "url": "http://localhost:3000"\n    }\n  ],\n  "paths": {\n    "/user": {\n      "get": {\n        "summary": "Returns details about a particular user",\n        "operationId": "listUser",\n        "tags": [\n          "user"\n        ],\n        "parameters": [\n          {\n            "name": "id",\n            "in": "query",\n            "description": "ID of the user",\n            "required": true,\n            "schema": {\n              "type": "integer",\n              "format": "int32"\n            }\n          }\n        ],\n        "responses": {\n          "200": {\n            "description": "Details about a user by ID",\n            "headers": {\n              "x-next": {\n                "description": "A link to the next page of responses",\n                "schema": {\n                  "type": "string"\n                }\n              }\n            },\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/User\\\\\'"\n                }\n              }\n            }\n          },\n          "default": {\n            "description": "Unexpected error",\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/Error\\\\\'"\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  },\n  "components": {\n    "schemas": {\n      "User": {\n        "type": "object",\n        "required": [\n          "id",\n          "name"\n        ],\n        "properties": {\n          "id": {\n            "type": "integer",\n            "format": "int64"\n          },\n          "name": {\n            "type": "string"\n          },\n          "tag": {\n            "type": "string"\n          }\n        }\n      },\n      "Error": {\n        "type": "object",\n        "required": [\n          "code",\n          "message"\n        ],\n        "properties": {\n          "code": {\n            "type": "integer",\n            "format": "int32"\n          },\n          "message": {\n            "type": "string"\n          }\n        }\n      }\n    }\n  }\n}',
                ],
              }),
            ),
            type: v.pipe(v.string(), v.metadata({ examples: ['openapi3'] })),
          }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        schema: v.partial(
          v.object({
            apiVersion: v.pipe(
              v.string(),
              v.metadata({ examples: ['ad810c39-df60-434e-a76f-a2192cd8d81f'] }),
            ),
            createdAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
            createdBy: v.pipe(v.string(), v.metadata({ examples: ['5665'] })),
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['e3b3a0b7-34d5-4fc5-83e0-118bd9e8c822'] }),
            ),
            language: v.pipe(v.string(), v.metadata({ examples: ['yaml'] })),
            type: v.pipe(v.string(), v.metadata({ examples: ['openapi3'] })),
            updateBy: v.pipe(v.string(), v.metadata({ examples: ['5665'] })),
            updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
          }),
        ),
      }),
    ),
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
  .input(v.object({ apiId: v.string(), apiVersionId: v.string(), schemaId: v.string() }))
  .output(
    v.partial(
      v.object({
        schema: v.partial(
          v.object({
            apiVersion: v.pipe(
              v.string(),
              v.metadata({ examples: ['ad810c39-df60-434e-a76f-a2192cd8d81f'] }),
            ),
            createdAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
            createdBy: v.pipe(v.string(), v.metadata({ examples: ['5665'] })),
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['e3b3a0b7-34d5-4fc5-83e0-118bd9e8c822'] }),
            ),
            language: v.pipe(v.string(), v.metadata({ examples: ['yaml'] })),
            type: v.pipe(v.string(), v.metadata({ examples: ['openapi3'] })),
            updateBy: v.pipe(v.string(), v.metadata({ examples: ['5665'] })),
            updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
          }),
        ),
      }),
    ),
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
    v.object({
      apiId: v.string(),
      apiVersionId: v.string(),
      schemaId: v.string(),
      schema: v.optional(
        v.partial(
          v.object({
            language: v.pipe(v.string(), v.metadata({ examples: ['json'] })),
            schema: v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  '{\n  "openapi": "3.0.0",\n  "info": null,\n  "version": "v1.0",\n  "title": "APi",\n  "servers": [\n    {\n      "url": "http://localhost:3000"\n    }\n  ],\n  "paths": {\n    "/user": {\n      "get": {\n        "summary": "Returns details about a particular user",\n        "operationId": "listUser",\n        "tags": [\n          "user"\n        ],\n        "parameters": [\n          {\n            "name": "id",\n            "in": "query",\n            "description": "ID of the user",\n            "required": true,\n            "schema": {\n              "type": "integer",\n              "format": "int32"\n            }\n          }\n        ],\n        "responses": {\n          "200": {\n            "description": "Details about a user by ID",\n            "headers": {\n              "x-next": {\n                "description": "A link to the next page of responses",\n                "schema": {\n                  "type": "string"\n                }\n              }\n            },\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/User\\\\\'"\n                }\n              }\n            }\n          },\n          "default": {\n            "description": "Unexpected error",\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/Error\\\\\'"\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  },\n  "components": {\n    "schemas": {\n      "User": {\n        "type": "object",\n        "required": [\n          "id",\n          "name"\n        ],\n        "properties": {\n          "id": {\n            "type": "integer",\n            "format": "int64"\n          },\n          "name": {\n            "type": "string"\n          },\n          "tag": {\n            "type": "string"\n          }\n        }\n      },\n      "Error": {\n        "type": "object",\n        "required": [\n          "code",\n          "message"\n        ],\n        "properties": {\n          "code": {\n            "type": "integer",\n            "format": "int32"\n          },\n          "message": {\n            "type": "string"\n          }\n        }\n      }\n    }\n  }\n}',
                ],
              }),
            ),
            type: v.pipe(v.string(), v.metadata({ examples: ['openapi3'] })),
          }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        schema: v.partial(
          v.object({
            apiVersion: v.pipe(
              v.string(),
              v.metadata({ examples: ['ad810c39-df60-434e-a76f-a2192cd8d81f'] }),
            ),
            createdAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
            createdBy: v.pipe(v.string(), v.metadata({ examples: ['5665'] })),
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['e3b3a0b7-34d5-4fc5-83e0-118bd9e8c822'] }),
            ),
            language: v.pipe(v.string(), v.metadata({ examples: ['yaml'] })),
            type: v.pipe(v.string(), v.metadata({ examples: ['openapi3'] })),
            updateBy: v.pipe(v.string(), v.metadata({ examples: ['5665'] })),
            updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
          }),
        ),
      }),
    ),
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
    v.object({
      apiId: v.string(),
      apiVersionId: v.string(),
      schemaId: v.string(),
      workspace: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{workspaceId}}'] }))),
      name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My generated collection'] }))),
      relations: v.optional(
        v.array(
          v.partial(
            v.object({ type: v.pipe(v.string(), v.metadata({ examples: ['contracttest'] })) }),
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        collection: v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['e6b0d46a-8722-4f42-ab86-f5f473187ddf'] }),
            ),
            uid: v.pipe(
              v.string(),
              v.metadata({ examples: ['112098-e6b0d46a-8722-4f42-ab86-f5f473187ddf'] }),
            ),
          }),
        ),
        relations: v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['4b40f06a-5a6a-448f-bfcd-a6dbcb68da22'] }),
              ),
              type: v.pipe(v.string(), v.metadata({ examples: ['contracttest'] })),
            }),
          ),
        ),
      }),
    ),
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
  .input(v.object({ apiId: v.string(), apiVersionId: v.string() }))
  .output(
    v.partial(
      v.object({
        testsuite: v.array(
          v.partial(
            v.object({
              collectionId: v.pipe(
                v.string(),
                v.metadata({ examples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'] }),
              ),
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['C test'] })),
              updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-08-29T10:18:11.000Z'] })),
            }),
          ),
        ),
      }),
    ),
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
    v.object({
      apiId: v.pipe(v.string(), v.metadata({ examples: ['{{apiId}}'] })),
      apiVersionId: v.pipe(v.string(), v.metadata({ examples: ['{{apiVersionId}}'] })),
      entityType: v.pipe(v.string(), v.metadata({ examples: ['{{entityType}}'] })),
      entityId: v.pipe(v.string(), v.metadata({ examples: ['{{entityId}}'] })),
    }),
  )
  .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
