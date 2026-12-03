import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
                updatedAt: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['2019-08-29T10:18:11.000Z'] }),
                ),
              }),
            ),
          ),
        }),
      ),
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
                updatedAt: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['2019-08-29T10:18:11.000Z'] }),
                ),
              }),
            ),
          ),
        }),
      ),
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
                updatedAt: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['2019-08-29T10:18:11.000Z'] }),
                ),
              }),
            ),
          ),
        }),
      ),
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
                updatedAt: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['2019-08-29T10:18:11.000Z'] }),
                ),
              }),
            ),
          ),
        }),
      ),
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
                updatedAt: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['2019-08-29T10:18:11.000Z'] }),
                ),
              }),
            ),
          ),
        }),
      ),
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
                updatedAt: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['2019-08-29T10:18:11.000Z'] }),
                ),
              }),
            ),
          ),
        }),
      ),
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
      v.object({
        apiId: v.pipe(v.string(), v.metadata({ examples: ['{{apiId}}'] })),
        apiVersionId: v.pipe(v.string(), v.metadata({ examples: ['{{apiVersionId}}'] })),
        entityType: v.pipe(v.string(), v.metadata({ examples: ['{{entityType}}'] })),
        entityId: v.pipe(v.string(), v.metadata({ examples: ['{{entityId}}'] })),
      }),
    )
    .output(
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.partial(
        v.object({
          collections: v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['dac5eac9-148d-a32e-b76b-3edee9da28f7'] }),
                ),
                name: v.pipe(v.string(), v.metadata({ examples: ['Cloud API'] })),
                owner: v.pipe(v.string(), v.metadata({ examples: ['631643'] })),
                uid: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['631643-dac5eac9-148d-a32e-b76b-3edee9da28f7'] }),
                ),
              }),
            ),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          collection: v.partial(
            v.object({
              info: v.partial(
                v.object({
                  description: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['This is just a sample collection.'] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Sample Collection {{$randomInt}}'] }),
                  ),
                  schema: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
                      ],
                    }),
                  ),
                }),
              ),
              item: v.array(
                v.partial(
                  v.object({
                    item: v.array(
                      v.partial(
                        v.object({
                          name: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['Sample POST Request'] }),
                          ),
                          request: v.partial(
                            v.object({
                              body: v.partial(
                                v.object({
                                  mode: v.pipe(v.string(), v.metadata({ examples: ['raw'] })),
                                  raw: v.pipe(
                                    v.string(),
                                    v.metadata({ examples: ['{"data": "123"}'] }),
                                  ),
                                }),
                              ),
                              description: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['This is a sample POST Request'] }),
                              ),
                              header: v.array(
                                v.partial(
                                  v.object({
                                    key: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['Content-Type'] }),
                                    ),
                                    value: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['application/json'] }),
                                    ),
                                  }),
                                ),
                              ),
                              method: v.pipe(v.string(), v.metadata({ examples: ['POST'] })),
                              url: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['https://postman-echo.com/post'] }),
                              ),
                            }),
                          ),
                        }),
                      ),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['This is a folder'] })),
                  }),
                ),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          collection: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['2412a72c-1d8e-491b-aced-93809c0e94e9'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['Sample Collection'] })),
              uid: v.pipe(
                v.string(),
                v.metadata({ examples: ['5852-2412a72c-1d8e-491b-aced-93809c0e94e9'] }),
              ),
            }),
          ),
        }),
      ),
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
      v.object({
        collection_uid: v.string(),
        workspace: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{workspace_id}}'] }))),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Fork name'] }))),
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
      v.partial(
        v.object({
          destination: v.pipe(
            v.string(),
            v.metadata({ examples: ['{{destination_collection_uid}}'] }),
          ),
          source: v.pipe(v.string(), v.metadata({ examples: ['{{source_collection_uid}}'] })),
          strategy: v.pipe(v.string(), v.metadata({ examples: ['deleteSource'] })),
        }),
      ),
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
    .input(v.object({ collection_uid: v.string() }))
    .output(
      v.partial(
        v.object({
          collection: v.partial(
            v.object({
              info: v.partial(
                v.object({
                  _postman_id: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['f2e66c2e-5297-e4a5-739e-20cbb90900e3'] }),
                  ),
                  description: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'This is a sample collection that makes a tiny request to Postman Echo service to get the list of request headers sent by a HTTP client.',
                      ],
                    }),
                  ),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Sample Collection'] })),
                  schema: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://schema.getpostman.com/json/collection/v2.0.0/collection.json',
                      ],
                    }),
                  ),
                }),
              ),
              item: v.array(
                v.partial(
                  v.object({
                    event: v.array(
                      v.partial(
                        v.object({
                          listen: v.pipe(v.string(), v.metadata({ examples: ['test'] })),
                          script: v.partial(
                            v.object({
                              exec: v.pipe(
                                v.string(),
                                v.metadata({
                                  examples: [
                                    'var responseJSON;\ntry {\n    tests["Body contains headers"] = responseBody.has("headers");\n    responseJSON = JSON.parse(responseBody);\n    tests["Header contains host"] = "host" in responseJSON.headers;\n    tests["Header contains test parameter sent as part of request header"] = "my-sample-header" in responseJSON.headers;\n}\ncatch (e) { }\n\n\n\n',
                                  ],
                                }),
                              ),
                              type: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['text/javascript'] }),
                              ),
                            }),
                          ),
                        }),
                      ),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['82ee981b-e19f-962a-401e-ea34ebfb4848'] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['Request Headers'] })),
                    request: v.partial(
                      v.object({
                        body: v.partial(
                          v.object({
                            formdata: v.array(v.any()),
                            mode: v.pipe(v.string(), v.metadata({ examples: ['formdata'] })),
                          }),
                        ),
                        description: v.pipe(v.string(), v.metadata({ examples: [''] })),
                        header: v.array(
                          v.partial(
                            v.object({
                              description: v.pipe(v.string(), v.metadata({ examples: [''] })),
                              key: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['my-sample-header'] }),
                              ),
                              value: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['Lorem ipsum dolor sit amet'] }),
                              ),
                            }),
                          ),
                        ),
                        method: v.pipe(v.string(), v.metadata({ examples: ['GET'] })),
                        url: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['https://echo.getpostman.com/headers'] }),
                        ),
                      }),
                    ),
                    response: v.array(v.any()),
                  }),
                ),
              ),
              variables: v.array(v.any()),
            }),
          ),
        }),
      ),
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
      v.object({
        collection_uid: v.string(),
        collection: v.optional(
          v.partial(
            v.object({
              info: v.partial(
                v.object({
                  _postman_id: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['174bad7c-07e3-45f3-914f-36cf84e5586f'] }),
                  ),
                  description: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['This is just a sample collection.'] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Sample Collection {{$randomInt}}'] }),
                  ),
                  schema: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
                      ],
                    }),
                  ),
                }),
              ),
              item: v.array(
                v.partial(
                  v.object({
                    item: v.array(
                      v.partial(
                        v.object({
                          name: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['Sample POST Request'] }),
                          ),
                          request: v.partial(
                            v.object({
                              body: v.partial(
                                v.object({
                                  mode: v.pipe(v.string(), v.metadata({ examples: ['raw'] })),
                                  raw: v.pipe(
                                    v.string(),
                                    v.metadata({ examples: ['{"data": "123"}'] }),
                                  ),
                                }),
                              ),
                              description: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['This is a sample POST Request'] }),
                              ),
                              header: v.array(
                                v.partial(
                                  v.object({
                                    key: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['Content-Type'] }),
                                    ),
                                    value: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['application/json'] }),
                                    ),
                                  }),
                                ),
                              ),
                              method: v.pipe(v.string(), v.metadata({ examples: ['POST'] })),
                              url: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['https://postman-echo.com/post'] }),
                              ),
                            }),
                          ),
                        }),
                      ),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['This is a folder'] })),
                  }),
                ),
              ),
            }),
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
                v.metadata({ examples: ['1d3daef4-2037-4584-ab86-bafd8c8f8a55'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['Sample Collection'] })),
              uid: v.pipe(
                v.string(),
                v.metadata({ examples: ['5852-1d3daef4-2037-4584-ab86-bafd8c8f8a55'] }),
              ),
            }),
          ),
        }),
      ),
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
    .input(v.object({ collection_uid: v.string() }))
    .output(
      v.partial(
        v.object({
          collection: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['a14c6da7-afba-4a84-bf22-4febbaaced6c'] }),
              ),
              uid: v.pipe(
                v.string(),
                v.metadata({ examples: ['5852-a14c6da7-afba-4a84-bf22-4febbaaced6c'] }),
              ),
            }),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          environments: v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['357668d2-84f1-2264-438b-113095359f80'] }),
                ),
                name: v.pipe(v.string(), v.metadata({ examples: ['Postman Cloud API'] })),
                owner: v.pipe(v.string(), v.metadata({ examples: ['631643'] })),
                uid: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['631643-357668d2-84f1-2264-438b-113095359f80'] }),
                ),
              }),
            ),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          environment: v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.metadata({ examples: ['Sample Environment Name (required)'] }),
              ),
              values: v.array(
                v.partial(
                  v.object({
                    key: v.pipe(v.string(), v.metadata({ examples: ['variable_name_1'] })),
                    value: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['The value of the variable'] }),
                    ),
                  }),
                ),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          environment: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['f158266e-306b-4702-a2b9-e4ede7878b7a'] }),
              ),
              name: v.pipe(
                v.string(),
                v.metadata({ examples: ['Sample Environment Name (required)'] }),
              ),
              uid: v.pipe(
                v.string(),
                v.metadata({ examples: ['5665-f158266e-306b-4702-a2b9-e4ede7878b7a'] }),
              ),
            }),
          ),
        }),
      ),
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
    .input(v.object({ environment_uid: v.string() }))
    .output(
      v.partial(
        v.object({
          environment: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['84a119b6-f4b1-9120-5f11-a73b17818d70'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['Postman Cloud API.template'] })),
              values: v.array(
                v.partial(
                  v.object({
                    enabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    hovered: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    key: v.pipe(v.string(), v.metadata({ examples: ['postman_api_key'] })),
                    type: v.pipe(v.string(), v.metadata({ examples: ['text'] })),
                    value: v.pipe(v.string(), v.metadata({ examples: [''] })),
                  }),
                ),
              ),
            }),
          ),
        }),
      ),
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
      v.object({
        environment_uid: v.string(),
        environment: v.optional(
          v.partial(
            v.object({
              name: v.pipe(v.string(), v.metadata({ examples: ['New Name'] })),
              values: v.array(
                v.partial(
                  v.object({
                    key: v.pipe(v.string(), v.metadata({ examples: ['name'] })),
                    value: v.pipe(v.string(), v.metadata({ examples: ['Bruce Wayne'] })),
                  }),
                ),
              ),
            }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          environment: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['357668d2-84f1-2264-438b-113095359f80'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['New Name'] })),
              uid: v.pipe(
                v.string(),
                v.metadata({ examples: ['631643-357668d2-84f1-2264-438b-113095359f80'] }),
              ),
            }),
          ),
        }),
      ),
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
    .input(v.object({ environment_uid: v.string() }))
    .output(
      v.partial(
        v.object({
          environment: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['4dfb28a4-9a6c-4ce4-b31a-17c26a8b2cce'] }),
              ),
              uid: v.pipe(
                v.string(),
                v.metadata({ examples: ['5852-4dfb28a4-9a6c-4ce4-b31a-17c26a8b2cce'] }),
              ),
            }),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          collections: v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['b31be584-1b1e-4444-b581-761edf88fe77'] }),
                ),
                name: v.pipe(v.string(), v.metadata({ examples: ['Swagger Petstore'] })),
                uid: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['2282-b31be584-1b1e-4444-b581-761edf88fe77'] }),
                ),
              }),
            ),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          input: v.partial(
            v.object({
              info: v.partial(
                v.object({
                  license: v.partial(
                    v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['MIT'] })) }),
                  ),
                  title: v.pipe(v.string(), v.metadata({ examples: ['Swagger Petstore'] })),
                  version: v.pipe(v.string(), v.metadata({ examples: ['1.0.0'] })),
                }),
              ),
              openapi: v.pipe(v.string(), v.metadata({ examples: ['3.0.0'] })),
              paths: v.partial(
                v.object({
                  '/pets': v.partial(
                    v.object({
                      get: v.partial(
                        v.object({
                          operationId: v.pipe(v.string(), v.metadata({ examples: ['listPets'] })),
                          parameters: v.array(
                            v.partial(
                              v.object({
                                description: v.pipe(
                                  v.string(),
                                  v.metadata({ examples: ['limit'] }),
                                ),
                                in: v.pipe(v.string(), v.metadata({ examples: ['query'] })),
                                name: v.pipe(v.string(), v.metadata({ examples: ['limit'] })),
                                required: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                                schema: v.partial(
                                  v.object({
                                    format: v.pipe(v.string(), v.metadata({ examples: ['int32'] })),
                                    type: v.pipe(v.string(), v.metadata({ examples: ['integer'] })),
                                  }),
                                ),
                              }),
                            ),
                          ),
                          responses: v.partial(
                            v.object({
                              default: v.partial(
                                v.object({
                                  content: v.partial(
                                    v.object({
                                      'application/json': v.partial(
                                        v.object({
                                          schema: v.partial(
                                            v.object({
                                              properties: v.partial(
                                                v.object({
                                                  code: v.partial(
                                                    v.object({
                                                      format: v.pipe(
                                                        v.string(),
                                                        v.metadata({ examples: ['int32'] }),
                                                      ),
                                                      type: v.pipe(
                                                        v.string(),
                                                        v.metadata({ examples: ['integer'] }),
                                                      ),
                                                    }),
                                                  ),
                                                  message: v.partial(
                                                    v.object({
                                                      type: v.pipe(
                                                        v.string(),
                                                        v.metadata({ examples: ['string'] }),
                                                      ),
                                                    }),
                                                  ),
                                                }),
                                              ),
                                              required: v.array(
                                                v.pipe(
                                                  v.string(),
                                                  v.metadata({ examples: ['code'] }),
                                                ),
                                              ),
                                            }),
                                          ),
                                        }),
                                      ),
                                    }),
                                  ),
                                  description: v.pipe(
                                    v.string(),
                                    v.metadata({ examples: ['unexpected error'] }),
                                  ),
                                }),
                              ),
                            }),
                          ),
                          summary: v.pipe(v.string(), v.metadata({ examples: ['List all pets'] })),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              servers: v.array(
                v.partial(
                  v.object({
                    url: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['http://petstore.swagger.io/v1'] }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          type: v.pipe(v.string(), v.metadata({ examples: ['json'] })),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          collections: v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['b31be584-1b1e-4444-b581-761edf88fe77'] }),
                ),
                name: v.pipe(v.string(), v.metadata({ examples: ['Swagger Petstore'] })),
                uid: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['2282-b31be584-1b1e-4444-b581-761edf88fe77'] }),
                ),
              }),
            ),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          operations: v.array(
            v.partial(
              v.object({
                limit: v.pipe(v.number(), v.metadata({ examples: [1000000] })),
                name: v.pipe(v.string(), v.metadata({ examples: ['mock_usage'] })),
                overage: v.pipe(v.number(), v.metadata({ examples: [0] })),
                usage: v.pipe(v.number(), v.metadata({ examples: [2382] })),
              }),
            ),
          ),
          user: v.partial(
            v.object({
              avatar: v.pipe(
                v.string(),
                v.metadata({
                  examples: ['https://www.gravatar.com/avatar/e1f3994f2632af3d1c8c2dcc168a10e6'],
                }),
              ),
              email: v.pipe(v.string(), v.metadata({ examples: ['janedoe@example.com'] })),
              fullName: v.pipe(v.string(), v.metadata({ examples: ['Jane Doe'] })),
              id: v.pipe(v.string(), v.metadata({ examples: ['631643'] })),
              isPublic: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
              username: v.pipe(v.string(), v.metadata({ examples: ['janedoe'] })),
            }),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          mocks: v.array(
            v.partial(
              v.object({
                collection: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] }),
                ),
                environment: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] }),
                ),
                id: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] }),
                ),
                mockUrl: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: ['https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io'],
                  }),
                ),
                owner: v.pipe(v.string(), v.metadata({ examples: ['1679925'] })),
                uid: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'] }),
                ),
              }),
            ),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          mock: v.partial(
            v.object({
              collection: v.pipe(
                v.string(),
                v.metadata({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] }),
              ),
              environment: v.pipe(
                v.string(),
                v.metadata({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          mock: v.partial(
            v.object({
              collection: v.pipe(
                v.string(),
                v.metadata({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] }),
              ),
              environment: v.pipe(
                v.string(),
                v.metadata({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] }),
              ),
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] }),
              ),
              mockUrl: v.pipe(
                v.string(),
                v.metadata({
                  examples: ['https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io'],
                }),
              ),
              owner: v.pipe(v.string(), v.metadata({ examples: ['1679925'] })),
              uid: v.pipe(
                v.string(),
                v.metadata({ examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'] }),
              ),
            }),
          ),
        }),
      ),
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
    .input(v.object({ mock_uid: v.string() }))
    .output(
      v.partial(
        v.object({
          mock: v.partial(
            v.object({
              collection: v.pipe(
                v.string(),
                v.metadata({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] }),
              ),
              environment: v.pipe(
                v.string(),
                v.metadata({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] }),
              ),
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] }),
              ),
              mockUrl: v.pipe(
                v.string(),
                v.metadata({
                  examples: ['https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io'],
                }),
              ),
              owner: v.pipe(v.string(), v.metadata({ examples: ['1679925'] })),
              uid: v.pipe(
                v.string(),
                v.metadata({ examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'] }),
              ),
            }),
          ),
        }),
      ),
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
      v.object({
        mock_uid: v.string(),
        mock: v.optional(
          v.partial(
            v.object({
              description: v.pipe(
                v.string(),
                v.metadata({ examples: ['example describing update mock description'] }),
              ),
              environment: v.pipe(
                v.string(),
                v.metadata({ examples: ['11582779-ac1b6608-deb7-4c05-9d48-ee775aabfc19'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['My Mock Server'] })),
              private: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
              versionTag: v.pipe(
                v.string(),
                v.metadata({ examples: ['abf07d3d-f8ec-47d4-8015-9fe83078b4ec'] }),
              ),
            }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          mock: v.partial(
            v.object({
              collection: v.pipe(
                v.string(),
                v.metadata({ examples: ['11582779-fd6797e2-de6b-4699-975c-85290e4c2499'] }),
              ),
              config: v.partial(
                v.object({
                  headers: v.array(v.any()),
                  matchBody: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  matchQueryParams: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                  matchWildcards: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                }),
              ),
              environment: v.pipe(
                v.string(),
                v.metadata({ examples: ['11582779-ac1b6608-deb7-4c05-9d48-ee775aabfc19'] }),
              ),
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'] }),
              ),
              mockUrl: v.pipe(
                v.string(),
                v.metadata({
                  examples: ['https://06040138-dd6b-4cce-9a02-7e1c1ab59723.mock.pstmn.io'],
                }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['My Mock Server'] })),
              owner: v.pipe(v.string(), v.metadata({ examples: ['11582779'] })),
              uid: v.pipe(
                v.string(),
                v.metadata({ examples: ['11582779-06040138-dd6b-4cce-9a02-7e1c1ab59723'] }),
              ),
            }),
          ),
        }),
      ),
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
    .input(v.object({ mock_uid: v.string() }))
    .output(
      v.partial(
        v.object({
          mock: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] }),
              ),
              uid: v.pipe(
                v.string(),
                v.metadata({ examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'] }),
              ),
            }),
          ),
        }),
      ),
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
    .input(v.object({ mock_uid: v.string() }))
    .output(
      v.partial(
        v.object({
          mock: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'] }),
              ),
            }),
          ),
        }),
      ),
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
    .input(v.object({ mock_uid: v.string() }))
    .output(
      v.partial(
        v.object({
          mock: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'] }),
              ),
            }),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          monitors: v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['1e6b6c77-2031-42d0-9948-76d7251b2dd1'] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['Batman & Sherlock Holmes Monitor'] }),
                ),
                owner: v.pipe(v.string(), v.metadata({ examples: ['5852'] })),
                uid: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['5852-1e6b6c77-2031-42d0-9948-76d7251b2dd1'] }),
                ),
              }),
            ),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          monitor: v.partial(
            v.object({
              collection: v.pipe(
                v.string(),
                v.metadata({ examples: ['5852-8d05dd85-222c-1452-553b-e76a531b71ed'] }),
              ),
              environment: v.pipe(
                v.string(),
                v.metadata({ examples: ['5852-8a4c21ea-2a36-40d1-a82d-d717fac9d6ef'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['This is a Monitor Name'] })),
              schedule: v.partial(
                v.object({
                  cron: v.pipe(v.string(), v.metadata({ examples: ['0 0 * * *'] })),
                  timezone: v.pipe(v.string(), v.metadata({ examples: ['Asia/Kolkata'] })),
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          monitor: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['1e6b6dfd-7ba4-4590-9ee1-5948102d7797'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['Monitor Name'] })),
              uid: v.pipe(
                v.string(),
                v.metadata({ examples: ['5852-1e6b6dfd-7ba4-4590-9ee1-5948102d7797'] }),
              ),
            }),
          ),
        }),
      ),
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
    .input(v.object({ monitor_uid: v.string() }))
    .output(
      v.partial(
        v.object({
          monitor: v.partial(
            v.object({
              collectionUid: v.pipe(
                v.string(),
                v.metadata({ examples: ['5852-8d05dd85-222c-1452-553b-e76a531b71ed'] }),
              ),
              distribution: v.array(v.any()),
              environmentUid: v.pipe(
                v.string(),
                v.metadata({ examples: ['5851-8d05dd85-222c-1452-553b-e76a531b71ed'] }),
              ),
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['1e6b6cc1-c760-48e0-968f-4bfaeeae9af1'] }),
              ),
              lastRun: v.partial(
                v.object({
                  finishedAt: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2020-03-25T15:45:31.340Z'] }),
                  ),
                  startedAt: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2020-03-25T15:45:29.218Z'] }),
                  ),
                  stats: v.partial(
                    v.object({
                      assertions: v.partial(
                        v.object({
                          failed: v.pipe(v.number(), v.metadata({ examples: [1] })),
                          total: v.pipe(v.number(), v.metadata({ examples: [8] })),
                        }),
                      ),
                      requests: v.partial(
                        v.object({ total: v.pipe(v.number(), v.metadata({ examples: [4] })) }),
                      ),
                    }),
                  ),
                  status: v.pipe(v.string(), v.metadata({ examples: ['failed'] })),
                }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['Postman Echo Monitor'] })),
              notifications: v.partial(
                v.object({
                  onError: v.array(
                    v.partial(
                      v.object({
                        email: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['john.appleseed@example.com'] }),
                        ),
                      }),
                    ),
                  ),
                  onFailure: v.array(
                    v.partial(
                      v.object({
                        email: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['john.appleseed@example.com'] }),
                        ),
                      }),
                    ),
                  ),
                }),
              ),
              options: v.partial(
                v.object({
                  followRedirects: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                  requestDelay: v.pipe(v.number(), v.metadata({ examples: [0] })),
                  requestTimeout: v.pipe(v.number(), v.metadata({ examples: [3000] })),
                  strictSSL: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                }),
              ),
              owner: v.pipe(v.string(), v.metadata({ examples: ['5852'] })),
              schedule: v.partial(
                v.object({
                  cron: v.pipe(v.string(), v.metadata({ examples: ['0 0 * * * *'] })),
                  nextRun: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2016-11-30T09:30:00.000Z'] }),
                  ),
                  timezone: v.pipe(v.string(), v.metadata({ examples: ['Asia/Calcutta'] })),
                }),
              ),
              uid: v.pipe(
                v.string(),
                v.metadata({ examples: ['5852-1e6b6cc1-c760-48e0-968f-4bfaeeae9af1'] }),
              ),
            }),
          ),
        }),
      ),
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
      v.object({
        monitor_uid: v.string(),
        monitor: v.optional(
          v.partial(
            v.object({
              name: v.pipe(v.string(), v.metadata({ examples: ['Updated Monitor Name'] })),
              schedule: v.partial(
                v.object({
                  cron: v.pipe(v.string(), v.metadata({ examples: ['*/5 * * * *'] })),
                  timezone: v.pipe(v.string(), v.metadata({ examples: ['America/Chicago'] })),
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
          monitor: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['1e6b6e2a-c2ad-4090-b750-0df4e6624352'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['Updated Monitor Name'] })),
              uid: v.pipe(
                v.string(),
                v.metadata({ examples: ['5852-1e6b6e2a-c2ad-4090-b750-0df4e6624352'] }),
              ),
            }),
          ),
        }),
      ),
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
    .input(v.object({ monitor_uid: v.string() }))
    .output(
      v.partial(
        v.object({
          monitor: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['1e6b8957-35f9-42a0-8d2f-f03d7085b3d2'] }),
              ),
              uid: v.pipe(
                v.string(),
                v.metadata({ examples: ['5852-1e6b8957-35f9-42a0-8d2f-f03d7085b3d2'] }),
              ),
            }),
          ),
        }),
      ),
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
    .input(v.object({ monitor_uid: v.string() }))
    .output(
      v.partial(
        v.object({
          run: v.partial(
            v.object({
              executions: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(v.number(), v.metadata({ examples: [1] })),
                    item: v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['b5e8d7dd-909c-4ba7-aef4-8609bc50b586'] }),
                        ),
                        name: v.pipe(v.string(), v.metadata({ examples: ['Sample POST Request'] })),
                      }),
                    ),
                    request: v.partial(
                      v.object({
                        body: v.partial(
                          v.object({
                            contentLength: v.pipe(v.number(), v.metadata({ examples: [18] })),
                            mode: v.pipe(v.string(), v.metadata({ examples: ['raw'] })),
                          }),
                        ),
                        headers: v.partial(
                          v.object({
                            accept: v.pipe(v.string(), v.metadata({ examples: ['*/*'] })),
                            'accept-encoding': v.pipe(
                              v.string(),
                              v.metadata({ examples: ['gzip, deflate'] }),
                            ),
                            'content-length': v.pipe(v.number(), v.metadata({ examples: [18] })),
                            'content-type': v.pipe(
                              v.string(),
                              v.metadata({ examples: ['application/json'] }),
                            ),
                          }),
                        ),
                        method: v.pipe(v.string(), v.metadata({ examples: ['POST'] })),
                        timestamp: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['2016-12-04T14:30:26.025Z'] }),
                        ),
                        url: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['echo.getpostman.com/post'] }),
                        ),
                      }),
                    ),
                    response: v.partial(
                      v.object({
                        body: v.partial(
                          v.object({
                            contentLength: v.pipe(v.number(), v.metadata({ examples: [298] })),
                          }),
                        ),
                        code: v.pipe(v.number(), v.metadata({ examples: [200] })),
                        headers: v.partial(
                          v.object({
                            connection: v.pipe(
                              v.string(),
                              v.metadata({ examples: ['keep-alive'] }),
                            ),
                            'content-encoding': v.pipe(
                              v.string(),
                              v.metadata({ examples: ['gzip'] }),
                            ),
                            'content-type': v.pipe(
                              v.string(),
                              v.metadata({ examples: ['application/json'] }),
                            ),
                            date: v.pipe(
                              v.string(),
                              v.metadata({ examples: ['Sun, 04 Dec 2016 14:30:26 GMT'] }),
                            ),
                            'transfer-encoding': v.pipe(
                              v.string(),
                              v.metadata({ examples: ['chunked'] }),
                            ),
                          }),
                        ),
                        responseSize: v.pipe(v.number(), v.metadata({ examples: [298] })),
                        responseTime: v.pipe(v.number(), v.metadata({ examples: [26] })),
                      }),
                    ),
                  }),
                ),
              ),
              failures: v.array(
                v.partial(
                  v.object({
                    assertion: v.partial(
                      v.object({
                        'Status code is 400': v.pipe(
                          v.boolean(),
                          v.metadata({ examples: [false] }),
                        ),
                      }),
                    ),
                    executionId: v.pipe(v.number(), v.metadata({ examples: [2] })),
                    message: v.pipe(
                      v.string(),
                      v.metadata({ examples: ["Expected 'Status code is 400' to be truthy"] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['AssertionError'] })),
                  }),
                ),
              ),
              info: v.partial(
                v.object({
                  collectionUid: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['5852-1d3daef4-2037-4584-ab86-bafd8c8f8a55'] }),
                  ),
                  finishedAt: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2016-12-04T14:30:26.000Z'] }),
                  ),
                  jobId: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['1e6ba2e3-1aaf-4c10-bd5f-905943284b2a'] }),
                  ),
                  monitorId: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['1e6b8970-fd13-4480-b011-b3b3e3cd271d'] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Sample Collection monitor 1 #56'] }),
                  ),
                  startedAt: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2016-12-04T14:30:25.000Z'] }),
                  ),
                  status: v.pipe(v.string(), v.metadata({ examples: ['failed'] })),
                }),
              ),
              stats: v.partial(
                v.object({
                  assertions: v.partial(
                    v.object({
                      failed: v.pipe(v.number(), v.metadata({ examples: [1] })),
                      total: v.pipe(v.number(), v.metadata({ examples: [1] })),
                    }),
                  ),
                  requests: v.partial(
                    v.object({
                      failed: v.pipe(v.number(), v.metadata({ examples: [1] })),
                      total: v.pipe(v.number(), v.metadata({ examples: [3] })),
                    }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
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
      v.object({
        workspace: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{workspace_id}}'] }))),
        webhook: v.optional(
          v.partial(
            v.object({
              collection: v.pipe(v.string(), v.metadata({ examples: ['{{collection_id}}'] })),
              name: v.pipe(v.string(), v.metadata({ examples: ['{{webhook_name}}'] })),
            }),
          ),
        ),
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
      v.partial(
        v.object({
          workspaces: v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['4e6d34c2-cfdb-4b33-8868-12a875bebda3'] }),
                ),
                name: v.pipe(v.string(), v.metadata({ examples: ['My Workspace'] })),
                type: v.pipe(v.string(), v.metadata({ examples: ['personal'] })),
              }),
            ),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          workspace: v.partial(
            v.object({
              collections: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['Straw hats'] })),
                    uid: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] }),
                    ),
                  }),
                ),
              ),
              description: v.pipe(v.string(), v.metadata({ examples: ['Some description'] })),
              environments: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['env'] })),
                    uid: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'] }),
                    ),
                  }),
                ),
              ),
              mocks: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'] }),
                    ),
                  }),
                ),
              ),
              monitors: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'] }),
                    ),
                  }),
                ),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['New Workspace'] })),
              type: v.pipe(v.string(), v.metadata({ examples: ['personal'] })),
            }),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          workspace: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['cfbcd9bf-cc8b-4d6f-b8ef-440a3e49e29f'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['New Workspace'] })),
            }),
          ),
        }),
      ),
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
    .input(v.object({ workspace_id: v.string() }))
    .output(
      v.partial(
        v.object({
          workspace: v.partial(
            v.object({
              collections: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['7c31b469-bd43-4411-9283-6d397855ee0e'] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['Mock demo - collection'] })),
                    uid: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['1234-7c31b469-bd43-4411-9283-6d397855ee0e'] }),
                    ),
                  }),
                ),
              ),
              description: v.pipe(v.string(), v.metadata({ examples: ['Demos.'] })),
              environments: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['423fd955-a9c8-47cd-9ab0-09a6a575c4be'] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['Mock demo - CNX'] })),
                    uid: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['1234-423fd955-a9c8-47cd-9ab0-09a6a575c4be'] }),
                    ),
                  }),
                ),
              ),
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['f8801e9e-03a4-4c7b-b31e-5db5cd771696'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['Demo workspace'] })),
              type: v.pipe(v.string(), v.metadata({ examples: ['personal'] })),
            }),
          ),
        }),
      ),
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
      v.object({
        workspace_id: v.string(),
        workspace: v.optional(
          v.partial(
            v.object({
              collections: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['Straw hats'] })),
                    uid: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] }),
                    ),
                  }),
                ),
              ),
              description: v.pipe(v.string(), v.metadata({ examples: ['Some description'] })),
              environments: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['env'] })),
                    uid: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'] }),
                    ),
                  }),
                ),
              ),
              mocks: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'] }),
                    ),
                  }),
                ),
              ),
              monitors: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'] }),
                    ),
                  }),
                ),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['New Workspace updated'] })),
            }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          workspace: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['cfbcd9bf-cc8b-4d6f-b8ef-440a3e49e29f'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['New Workspace'] })),
            }),
          ),
        }),
      ),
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
    .input(v.object({ workspace_id: v.string() }))
    .output(
      v.partial(
        v.object({
          workspace: v.partial(
            v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['{{workspace_id}}'] })) }),
          ),
        }),
      ),
    ),
}
