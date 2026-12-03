import { os } from '@orpc/server'
import * as z from 'zod'

export const getCollections = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollections = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsForkCollectionUid = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsMerge = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionUid = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCollectionsCollectionUid = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCollectionsCollectionUid = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
