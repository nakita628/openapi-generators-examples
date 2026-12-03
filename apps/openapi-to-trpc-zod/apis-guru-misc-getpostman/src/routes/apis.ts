import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const apisRouter = t.router({
  getApis: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApis: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisApiId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisApiId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersions: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisApiIdVersions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisApiIdVersionsApiVersionId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisApiIdVersionsApiVersionId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionIdContracttest: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionIdDocumentation: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionIdEnvironment: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionIdIntegrationtest: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionIdMonitor: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionIdRelations: t.procedure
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
                        examples: [
                          'https://4ccd755f-2c80-481b-a262-49b55e12f5e1.mock-beta.pstmn.io',
                        ],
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisApiIdVersionsApiVersionIdRelations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisApiIdVersionsApiVersionIdSchemas: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionIdSchemasSchemaId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisApiIdVersionsApiVersionIdSchemasSchemaId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisApiIdVersionsApiVersionIdSchemasSchemaIdCollections: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionIdTestsuite: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisApiIdVersionsApiVersionIdEntityTypeEntityIdSyncWithSchema: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
