import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const importRouter = t.router({
  postImportExported: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collections: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['b31be584-1b1e-4444-b581-761edf88fe77'],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Swagger Petstore'] }),
                ),
                uid: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['2282-b31be584-1b1e-4444-b581-761edf88fe77'],
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImportOpenapi: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          input: Schema.optionalKey(
            Schema.Struct({
              info: Schema.optionalKey(
                Schema.Struct({
                  license: Schema.optionalKey(
                    Schema.Struct({
                      name: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['MIT'] }),
                      ),
                    }),
                  ),
                  title: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Swagger Petstore'] }),
                  ),
                  version: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['1.0.0'] }),
                  ),
                }),
              ),
              openapi: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['3.0.0'] }),
              ),
              paths: Schema.optionalKey(
                Schema.Struct({
                  '/pets': Schema.optionalKey(
                    Schema.Struct({
                      get: Schema.optionalKey(
                        Schema.Struct({
                          operationId: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['listPets'] }),
                          ),
                          parameters: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                description: Schema.optionalKey(
                                  Schema.String.annotate({ jsonSchemaExamples: ['limit'] }),
                                ),
                                in: Schema.optionalKey(
                                  Schema.String.annotate({ jsonSchemaExamples: ['query'] }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({ jsonSchemaExamples: ['limit'] }),
                                ),
                                required: Schema.optionalKey(
                                  Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                                ),
                                schema: Schema.optionalKey(
                                  Schema.Struct({
                                    format: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['int32'] }),
                                    ),
                                    type: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['integer'] }),
                                    ),
                                  }),
                                ),
                              }),
                            ),
                          ),
                          responses: Schema.optionalKey(
                            Schema.Struct({
                              default: Schema.optionalKey(
                                Schema.Struct({
                                  content: Schema.optionalKey(
                                    Schema.Struct({
                                      'application/json': Schema.optionalKey(
                                        Schema.Struct({
                                          schema: Schema.optionalKey(
                                            Schema.Struct({
                                              properties: Schema.optionalKey(
                                                Schema.Struct({
                                                  code: Schema.optionalKey(
                                                    Schema.Struct({
                                                      format: Schema.optionalKey(
                                                        Schema.String.annotate({
                                                          jsonSchemaExamples: ['int32'],
                                                        }),
                                                      ),
                                                      type: Schema.optionalKey(
                                                        Schema.String.annotate({
                                                          jsonSchemaExamples: ['integer'],
                                                        }),
                                                      ),
                                                    }),
                                                  ),
                                                  message: Schema.optionalKey(
                                                    Schema.Struct({
                                                      type: Schema.optionalKey(
                                                        Schema.String.annotate({
                                                          jsonSchemaExamples: ['string'],
                                                        }),
                                                      ),
                                                    }),
                                                  ),
                                                }),
                                              ),
                                              required: Schema.optionalKey(
                                                Schema.Array(
                                                  Schema.String.annotate({
                                                    jsonSchemaExamples: ['code'],
                                                  }),
                                                ),
                                              ),
                                            }),
                                          ),
                                        }),
                                      ),
                                    }),
                                  ),
                                  description: Schema.optionalKey(
                                    Schema.String.annotate({
                                      jsonSchemaExamples: ['unexpected error'],
                                    }),
                                  ),
                                }),
                              ),
                            }),
                          ),
                          summary: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['List all pets'] }),
                          ),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              servers: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    url: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['http://petstore.swagger.io/v1'],
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['json'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collections: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['b31be584-1b1e-4444-b581-761edf88fe77'],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Swagger Petstore'] }),
                ),
                uid: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['2282-b31be584-1b1e-4444-b581-761edf88fe77'],
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
