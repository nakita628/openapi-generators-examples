import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const collectionsRouter = t.router({
  getCollections: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collections: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['dac5eac9-148d-a32e-b76b-3edee9da28f7'],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Cloud API'] }),
                ),
                owner: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['631643'] }),
                ),
                uid: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['631643-dac5eac9-148d-a32e-b76b-3edee9da28f7'],
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.optionalKey(
            Schema.Struct({
              info: Schema.optionalKey(
                Schema.Struct({
                  description: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['This is just a sample collection.'],
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['Sample Collection {{$randomInt}}'],
                    }),
                  ),
                  schema: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
                      ],
                    }),
                  ),
                }),
              ),
              item: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    item: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          name: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['Sample POST Request'] }),
                          ),
                          request: Schema.optionalKey(
                            Schema.Struct({
                              body: Schema.optionalKey(
                                Schema.Struct({
                                  mode: Schema.optionalKey(
                                    Schema.String.annotate({ jsonSchemaExamples: ['raw'] }),
                                  ),
                                  raw: Schema.optionalKey(
                                    Schema.String.annotate({
                                      jsonSchemaExamples: ['{"data": "123"}'],
                                    }),
                                  ),
                                }),
                              ),
                              description: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: ['This is a sample POST Request'],
                                }),
                              ),
                              header: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    key: Schema.optionalKey(
                                      Schema.String.annotate({
                                        jsonSchemaExamples: ['Content-Type'],
                                      }),
                                    ),
                                    value: Schema.optionalKey(
                                      Schema.String.annotate({
                                        jsonSchemaExamples: ['application/json'],
                                      }),
                                    ),
                                  }),
                                ),
                              ),
                              method: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['POST'] }),
                              ),
                              url: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: ['https://postman-echo.com/post'],
                                }),
                              ),
                            }),
                          ),
                        }),
                      ),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['This is a folder'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['2412a72c-1d8e-491b-aced-93809c0e94e9'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Sample Collection'] }),
              ),
              uid: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['5852-2412a72c-1d8e-491b-aced-93809c0e94e9'],
                }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_uid: Schema.String,
          workspace: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{workspace_id}}'] }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Fork name'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsMerge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          destination: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{destination_collection_uid}}'] }),
          ),
          source: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{source_collection_uid}}'] }),
          ),
          strategy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['deleteSource'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionUid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collection_uid: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.optionalKey(
            Schema.Struct({
              info: Schema.optionalKey(
                Schema.Struct({
                  _postman_id: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['f2e66c2e-5297-e4a5-739e-20cbb90900e3'],
                    }),
                  ),
                  description: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'This is a sample collection that makes a tiny request to Postman Echo service to get the list of request headers sent by a HTTP client.',
                      ],
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Sample Collection'] }),
                  ),
                  schema: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'https://schema.getpostman.com/json/collection/v2.0.0/collection.json',
                      ],
                    }),
                  ),
                }),
              ),
              item: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    event: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          listen: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['test'] }),
                          ),
                          script: Schema.optionalKey(
                            Schema.Struct({
                              exec: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: [
                                    'var responseJSON;\ntry {\n    tests["Body contains headers"] = responseBody.has("headers");\n    responseJSON = JSON.parse(responseBody);\n    tests["Header contains host"] = "host" in responseJSON.headers;\n    tests["Header contains test parameter sent as part of request header"] = "my-sample-header" in responseJSON.headers;\n}\ncatch (e) { }\n\n\n\n',
                                  ],
                                }),
                              ),
                              type: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['text/javascript'] }),
                              ),
                            }),
                          ),
                        }),
                      ),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['82ee981b-e19f-962a-401e-ea34ebfb4848'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Request Headers'] }),
                    ),
                    request: Schema.optionalKey(
                      Schema.Struct({
                        body: Schema.optionalKey(
                          Schema.Struct({
                            formdata: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                            mode: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['formdata'] }),
                            ),
                          }),
                        ),
                        description: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: [''] }),
                        ),
                        header: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              description: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: [''] }),
                              ),
                              key: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: ['my-sample-header'],
                                }),
                              ),
                              value: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: ['Lorem ipsum dolor sit amet'],
                                }),
                              ),
                            }),
                          ),
                        ),
                        method: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['GET'] }),
                        ),
                        url: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['https://echo.getpostman.com/headers'],
                          }),
                        ),
                      }),
                    ),
                    response: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                  }),
                ),
              ),
              variables: Schema.optionalKey(Schema.Array(Schema.Unknown)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_uid: Schema.String,
          collection: Schema.optionalKey(
            Schema.Struct({
              info: Schema.optionalKey(
                Schema.Struct({
                  _postman_id: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['174bad7c-07e3-45f3-914f-36cf84e5586f'],
                    }),
                  ),
                  description: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['This is just a sample collection.'],
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['Sample Collection {{$randomInt}}'],
                    }),
                  ),
                  schema: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
                      ],
                    }),
                  ),
                }),
              ),
              item: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    item: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          name: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['Sample POST Request'] }),
                          ),
                          request: Schema.optionalKey(
                            Schema.Struct({
                              body: Schema.optionalKey(
                                Schema.Struct({
                                  mode: Schema.optionalKey(
                                    Schema.String.annotate({ jsonSchemaExamples: ['raw'] }),
                                  ),
                                  raw: Schema.optionalKey(
                                    Schema.String.annotate({
                                      jsonSchemaExamples: ['{"data": "123"}'],
                                    }),
                                  ),
                                }),
                              ),
                              description: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: ['This is a sample POST Request'],
                                }),
                              ),
                              header: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    key: Schema.optionalKey(
                                      Schema.String.annotate({
                                        jsonSchemaExamples: ['Content-Type'],
                                      }),
                                    ),
                                    value: Schema.optionalKey(
                                      Schema.String.annotate({
                                        jsonSchemaExamples: ['application/json'],
                                      }),
                                    ),
                                  }),
                                ),
                              ),
                              method: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['POST'] }),
                              ),
                              url: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: ['https://postman-echo.com/post'],
                                }),
                              ),
                            }),
                          ),
                        }),
                      ),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['This is a folder'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['1d3daef4-2037-4584-ab86-bafd8c8f8a55'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Sample Collection'] }),
              ),
              uid: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['5852-1d3daef4-2037-4584-ab86-bafd8c8f8a55'],
                }),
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collection_uid: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['a14c6da7-afba-4a84-bf22-4febbaaced6c'],
                }),
              ),
              uid: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['5852-a14c6da7-afba-4a84-bf22-4febbaaced6c'],
                }),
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
