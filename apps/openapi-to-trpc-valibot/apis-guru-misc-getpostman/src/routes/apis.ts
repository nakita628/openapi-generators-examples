import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const apisRouter = t.router({
  getApis: t.procedure
    .input(
      v.partial(
        v.object({
          workspace: v.pipe(v.string(), v.metadata({ examples: ['{{workspaceId}}'] })),
          since: v.pipe(v.string(), v.metadata({ examples: ['{{since}}'] })),
          until: v.pipe(v.string(), v.metadata({ examples: ['{{until}}'] })),
          createdBy: v.pipe(v.string(), v.metadata({ examples: ['{{createdBy}}'] })),
          updatedBy: v.pipe(v.string(), v.metadata({ examples: ['{{updatedBy}}'] })),
          isPublic: v.pipe(v.string(), v.metadata({ examples: ['{{isPublic}}'] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['{{name}}'] })),
          summary: v.pipe(v.string(), v.metadata({ examples: ['{{summary}}'] })),
          description: v.pipe(v.string(), v.metadata({ examples: ['{{description}}'] })),
          sort: v.pipe(v.string(), v.metadata({ examples: ['{{sort}}'] })),
          direction: v.pipe(v.string(), v.metadata({ examples: ['{{direction}}'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApis: t.procedure
    .input(
      v.partial(
        v.object({
          workspace: v.pipe(v.string(), v.metadata({ examples: ['{{workspaceId}}'] })),
          api: v.partial(
            v.object({
              description: v.pipe(v.string(), v.metadata({ examples: ['This is description.'] })),
              name: v.pipe(v.string(), v.metadata({ examples: ['Sync Service API'] })),
              summary: v.pipe(
                v.string(),
                v.metadata({ examples: ['This is supposed to be a short summary.'] }),
              ),
            }),
          ),
        }),
      ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisApiId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisApiId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersions: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisApiIdVersions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisApiIdVersionsApiVersionId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisApiIdVersionsApiVersionId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionIdContracttest: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionIdDocumentation: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionIdEnvironment: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionIdIntegrationtest: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionIdMonitor: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionIdRelations: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisApiIdVersionsApiVersionIdRelations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisApiIdVersionsApiVersionIdSchemas: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionIdSchemasSchemaId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisApiIdVersionsApiVersionIdSchemasSchemaId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisApiIdVersionsApiVersionIdSchemasSchemaIdCollections: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionIdTestsuite: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisApiIdVersionsApiVersionIdEntityTypeEntityIdSyncWithSchema: t.procedure
    .input(
      v.object({
        apiId: v.pipe(v.string(), v.metadata({ examples: ['{{apiId}}'] })),
        apiVersionId: v.pipe(v.string(), v.metadata({ examples: ['{{apiVersionId}}'] })),
        entityType: v.pipe(v.string(), v.metadata({ examples: ['{{entityType}}'] })),
        entityId: v.pipe(v.string(), v.metadata({ examples: ['{{entityId}}'] })),
      }),
    )
    .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
