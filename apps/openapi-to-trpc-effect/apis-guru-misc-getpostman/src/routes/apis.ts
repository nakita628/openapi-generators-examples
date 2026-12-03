import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const apisRouter = t.router({
  getApis: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{workspaceId}}'] }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{since}}'] })),
          until: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{until}}'] })),
          createdBy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{createdBy}}'] }),
          ),
          updatedBy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{updatedBy}}'] }),
          ),
          isPublic: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{isPublic}}'] }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{name}}'] })),
          summary: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{summary}}'] }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{description}}'] }),
          ),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{sort}}'] })),
          direction: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{direction}}'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApis: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{workspaceId}}'] }),
          ),
          api: Schema.optionalKey(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['This is description.'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Sync Service API'] }),
              ),
              summary: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['This is supposed to be a short summary.'],
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api: Schema.optionalKey(
            Schema.Struct({
              createdAt: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
              ),
              createdBy: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5665'] }),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['This is supposed to handle markdown *descriptions*.'],
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['387c2863-6ee3-4a56-8210-225f774edade'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Sync API'] }),
              ),
              summary: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['This is a summary'] }),
              ),
              updatedAt: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api: Schema.optionalKey(
            Schema.Struct({
              createdAt: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
              ),
              createdBy: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5665'] }),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['This is a description.This is a description.'],
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['387c2863-6ee3-4a56-8210-225f774edade'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Sync API'] }),
              ),
              summary: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['This is a summary'] }),
              ),
              updatedAt: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisApiId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          api: Schema.optionalKey(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['This is an updated Description'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['New name'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api: Schema.optionalKey(
            Schema.Struct({
              createdAt: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
              ),
              createdBy: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5665'] }),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['This is a description.'] }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['387c2863-6ee3-4a56-8210-225f774edade'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Sync API'] }),
              ),
              summary: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['This is a summary'] }),
              ),
              updatedAt: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisApiId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['387c2863-6ee3-4a56-8210-225f774edade'],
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
  getApisApiIdVersions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                createdAt: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
                ),
                createdBy: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['5665'] }),
                ),
                description: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Description'] }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['024660a6-c837-46ca-91d8-7e8dd7c669de'],
                  }),
                ),
                name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0.1'] })),
                summary: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Summary'] }),
                ),
                updatedAt: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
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
  postApisApiIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          version: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1.0'] })),
              source: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['{{apiVersionId}}'] }),
                  ),
                  relations: Schema.optionalKey(
                    Schema.Struct({
                      documentation: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                      ),
                      mock: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                      ),
                      monitor: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                      ),
                    }),
                  ),
                  schema: Schema.optionalKey(
                    Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(
            Schema.Struct({
              api: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['2b95d07c-8379-4bd1-924f-e7e1af185284'],
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['d71cf403-c549-4c7c-9dc6-a6a105acf67c'],
                }),
              ),
              name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1.0'] })),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(
            Schema.Struct({
              api: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['06e41ca3-8bea-4bc5-a726-70338b9f1940'],
                }),
              ),
              createdAt: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2019-07-21T16:31:15.000Z'] }),
              ),
              createdBy: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5665'] }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['03c17f53-7e2e-427d-b55a-006b244f29ff'],
                }),
              ),
              name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0.1'] })),
              schema: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['3484cd1e-e00d-4c39-aea4-539663afe898'],
                  }),
                ),
              ),
              updatedAt: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2019-07-21T16:31:15.000Z'] }),
              ),
              updatedBy: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5665'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisApiIdVersionsApiVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          apiVersionId: Schema.String,
          version: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2.0'] })),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(
            Schema.Struct({
              api: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['2b95d07c-8379-4bd1-924f-e7e1af185284'],
                }),
              ),
              createdAt: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2019-07-26T11:24:15.000Z'] }),
              ),
              createdBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12'] })),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['d71cf403-c549-4c7c-9dc6-a6a105acf67c'],
                }),
              ),
              name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2.0'] })),
              updatedAt: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2019-08-09T09:27:36.000Z'] }),
              ),
              updatedBy: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5665'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisApiIdVersionsApiVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['03c17f53-7e2e-427d-b55a-006b244f29ff'],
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
  getApisApiIdVersionsApiVersionIdContracttest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contracttest: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                collectionId: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'],
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['C test'] }),
                ),
                updatedAt: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2019-08-29T10:18:11.000Z'] }),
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
  getApisApiIdVersionsApiVersionIdDocumentation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentation: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                collectionId: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'],
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['C test'] }),
                ),
                updatedAt: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2019-08-29T10:18:11.000Z'] }),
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
  getApisApiIdVersionsApiVersionIdEnvironment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['C test'] }),
                ),
                updatedAt: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2019-08-29T10:18:11.000Z'] }),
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
  getApisApiIdVersionsApiVersionIdIntegrationtest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrationtest: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                collectionId: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'],
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['C test'] }),
                ),
                updatedAt: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2019-08-29T10:18:11.000Z'] }),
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
  getApisApiIdVersionsApiVersionIdMonitor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          monitor: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'],
                  }),
                ),
                monitorId: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['C test'] }),
                ),
                updatedAt: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2019-08-29T10:18:11.000Z'] }),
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
  getApisApiIdVersionsApiVersionIdRelations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          relations: Schema.optionalKey(
            Schema.Struct({
              contracttest: Schema.optionalKey(
                Schema.Struct({
                  '2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2': Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'],
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['C test'] }),
                      ),
                      updatedAt: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['2019-08-29T10:18:11.000Z'],
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              integrationtest: Schema.optionalKey(
                Schema.Struct({
                  '521b0486-ab91-4d3a-9189-43c9380a0533': Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['521b0486-ab91-4d3a-9189-43c9380a0533'],
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['C1'] }),
                      ),
                      updatedAt: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['2019-08-29T11:40:39.000Z'],
                        }),
                      ),
                    }),
                  ),
                  'a236b715-e682-460b-97b6-c1db24f7612e': Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['a236b715-e682-460b-97b6-c1db24f7612e'],
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['C test'] }),
                      ),
                      updatedAt: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['2019-08-29T10:18:11.000Z'],
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              mock: Schema.optionalKey(
                Schema.Struct({
                  '4ccd755f-2c80-481b-a262-49b55e12f5e1': Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['4ccd755f-2c80-481b-a262-49b55e12f5e1'],
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Mock'] }),
                      ),
                      updatedAt: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['2019-08-20T10:18:13.000Z'],
                        }),
                      ),
                      url: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: [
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisApiIdVersionsApiVersionIdRelations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          apiVersionId: Schema.String,
          contracttest: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['collection-uid-1'] })),
          ),
          documentation: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['collection-uid-3'] })),
          ),
          mock: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['mock-uid-1'] })),
          ),
          testsuite: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['collection-uid-1'] })),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contracttest: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                jsonSchemaExamples: ['5bcece87-ca4b-4e75-a967-2a6845626164'],
              }),
            ),
          ),
          documentation: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                jsonSchemaExamples: ['2084eba6-a17b-4751-8f03-ea60f30ba19c'],
              }),
            ),
          ),
          testsuite: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                jsonSchemaExamples: ['e525fa71-035e-4620-acda-ce878524f1e7'],
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisApiIdVersionsApiVersionIdSchemas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          apiVersionId: Schema.String,
          schema: Schema.optionalKey(
            Schema.Struct({
              language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['yaml'] }),
              ),
              schema: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    '{\n  "openapi": "3.0.0",\n  "info": null,\n  "version": "v1.0",\n  "title": "APi",\n  "servers": [\n    {\n      "url": "http://localhost:3000"\n    }\n  ],\n  "paths": {\n    "/user": {\n      "get": {\n        "summary": "Returns details about a particular user",\n        "operationId": "listUser",\n        "tags": [\n          "user"\n        ],\n        "parameters": [\n          {\n            "name": "id",\n            "in": "query",\n            "description": "ID of the user",\n            "required": true,\n            "schema": {\n              "type": "integer",\n              "format": "int32"\n            }\n          }\n        ],\n        "responses": {\n          "200": {\n            "description": "Details about a user by ID",\n            "headers": {\n              "x-next": {\n                "description": "A link to the next page of responses",\n                "schema": {\n                  "type": "string"\n                }\n              }\n            },\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/User\\\\\'"\n                }\n              }\n            }\n          },\n          "default": {\n            "description": "Unexpected error",\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/Error\\\\\'"\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  },\n  "components": {\n    "schemas": {\n      "User": {\n        "type": "object",\n        "required": [\n          "id",\n          "name"\n        ],\n        "properties": {\n          "id": {\n            "type": "integer",\n            "format": "int64"\n          },\n          "name": {\n            "type": "string"\n          },\n          "tag": {\n            "type": "string"\n          }\n        }\n      },\n      "Error": {\n        "type": "object",\n        "required": [\n          "code",\n          "message"\n        ],\n        "properties": {\n          "code": {\n            "type": "integer",\n            "format": "int32"\n          },\n          "message": {\n            "type": "string"\n          }\n        }\n      }\n    }\n  }\n}',
                  ],
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['openapi3'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schema: Schema.optionalKey(
            Schema.Struct({
              apiVersion: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['ad810c39-df60-434e-a76f-a2192cd8d81f'],
                }),
              ),
              createdAt: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
              ),
              createdBy: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5665'] }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['e3b3a0b7-34d5-4fc5-83e0-118bd9e8c822'],
                }),
              ),
              language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['yaml'] }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['openapi3'] }),
              ),
              updateBy: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5665'] }),
              ),
              updatedAt: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionIdSchemasSchemaId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          apiVersionId: Schema.String,
          schemaId: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schema: Schema.optionalKey(
            Schema.Struct({
              apiVersion: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['ad810c39-df60-434e-a76f-a2192cd8d81f'],
                }),
              ),
              createdAt: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
              ),
              createdBy: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5665'] }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['e3b3a0b7-34d5-4fc5-83e0-118bd9e8c822'],
                }),
              ),
              language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['yaml'] }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['openapi3'] }),
              ),
              updateBy: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5665'] }),
              ),
              updatedAt: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisApiIdVersionsApiVersionIdSchemasSchemaId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          apiVersionId: Schema.String,
          schemaId: Schema.String,
          schema: Schema.optionalKey(
            Schema.Struct({
              language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['json'] }),
              ),
              schema: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    '{\n  "openapi": "3.0.0",\n  "info": null,\n  "version": "v1.0",\n  "title": "APi",\n  "servers": [\n    {\n      "url": "http://localhost:3000"\n    }\n  ],\n  "paths": {\n    "/user": {\n      "get": {\n        "summary": "Returns details about a particular user",\n        "operationId": "listUser",\n        "tags": [\n          "user"\n        ],\n        "parameters": [\n          {\n            "name": "id",\n            "in": "query",\n            "description": "ID of the user",\n            "required": true,\n            "schema": {\n              "type": "integer",\n              "format": "int32"\n            }\n          }\n        ],\n        "responses": {\n          "200": {\n            "description": "Details about a user by ID",\n            "headers": {\n              "x-next": {\n                "description": "A link to the next page of responses",\n                "schema": {\n                  "type": "string"\n                }\n              }\n            },\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/User\\\\\'"\n                }\n              }\n            }\n          },\n          "default": {\n            "description": "Unexpected error",\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/Error\\\\\'"\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  },\n  "components": {\n    "schemas": {\n      "User": {\n        "type": "object",\n        "required": [\n          "id",\n          "name"\n        ],\n        "properties": {\n          "id": {\n            "type": "integer",\n            "format": "int64"\n          },\n          "name": {\n            "type": "string"\n          },\n          "tag": {\n            "type": "string"\n          }\n        }\n      },\n      "Error": {\n        "type": "object",\n        "required": [\n          "code",\n          "message"\n        ],\n        "properties": {\n          "code": {\n            "type": "integer",\n            "format": "int32"\n          },\n          "message": {\n            "type": "string"\n          }\n        }\n      }\n    }\n  }\n}',
                  ],
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['openapi3'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schema: Schema.optionalKey(
            Schema.Struct({
              apiVersion: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['ad810c39-df60-434e-a76f-a2192cd8d81f'],
                }),
              ),
              createdAt: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
              ),
              createdBy: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5665'] }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['e3b3a0b7-34d5-4fc5-83e0-118bd9e8c822'],
                }),
              ),
              language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['yaml'] }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['openapi3'] }),
              ),
              updateBy: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5665'] }),
              ),
              updatedAt: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisApiIdVersionsApiVersionIdSchemasSchemaIdCollections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          apiVersionId: Schema.String,
          schemaId: Schema.String,
          workspace: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{workspaceId}}'] }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['My generated collection'] }),
          ),
          relations: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                type: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['contracttest'] }),
                ),
              }),
            ),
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
                  jsonSchemaExamples: ['e6b0d46a-8722-4f42-ab86-f5f473187ddf'],
                }),
              ),
              uid: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['112098-e6b0d46a-8722-4f42-ab86-f5f473187ddf'],
                }),
              ),
            }),
          ),
          relations: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['4b40f06a-5a6a-448f-bfcd-a6dbcb68da22'],
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['contracttest'] }),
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
  getApisApiIdVersionsApiVersionIdTestsuite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testsuite: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                collectionId: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'],
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['C test'] }),
                ),
                updatedAt: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2019-08-29T10:18:11.000Z'] }),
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
  putApisApiIdVersionsApiVersionIdEntityTypeEntityIdSyncWithSchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String.annotate({ jsonSchemaExamples: ['{{apiId}}'] }),
          apiVersionId: Schema.String.annotate({ jsonSchemaExamples: ['{{apiVersionId}}'] }),
          entityType: Schema.String.annotate({ jsonSchemaExamples: ['{{entityType}}'] }),
          entityId: Schema.String.annotate({ jsonSchemaExamples: ['{{entityId}}'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
