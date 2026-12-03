import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const collectionsRouter = t.router({
  getCollections: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollections: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsForkCollectionUid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsMerge: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionUid: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionUid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionUid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
