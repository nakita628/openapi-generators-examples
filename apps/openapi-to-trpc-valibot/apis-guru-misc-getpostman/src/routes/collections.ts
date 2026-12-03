import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const collectionsRouter = t.router({
  getCollections: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollections: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsForkCollectionUid: t.procedure
    .input(
      v.object({
        collection_uid: v.string(),
        workspace: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{workspace_id}}'] }))),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Fork name'] }))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsMerge: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionUid: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionUid: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionUid: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
