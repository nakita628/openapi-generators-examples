import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdminMappings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            mappings: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "This stub mapping's unique identifier",
                      }),
                    ),
                    metadata: Schema.optionalKey(
                      Schema.Struct({}).annotate({
                        description:
                          'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: "The stub mapping's name" }),
                    ),
                    newScenarioState: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The new state for the scenario to be updated to after this stub is served.',
                      }),
                    ),
                    persistent: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                      }),
                    ),
                    postServeActions: Schema.optionalKey(
                      Schema.Struct({}).annotate({
                        description:
                          'A map of the names of post serve action extensions to trigger and their parameters.',
                      }),
                    ),
                    priority: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1),
                      ).annotate({
                        description:
                          "This stub mapping's priority relative to others. 1 is highest.",
                      }),
                    ),
                    request: Schema.optionalKey(
                      Schema.Struct({
                        basicAuthCredentials: Schema.optionalKey(
                          Schema.Struct({
                            password: Schema.String,
                            username: Schema.String,
                          }).annotate({
                            description: 'Pre-emptive basic auth credentials to match against',
                          }),
                        ),
                        bodyPatterns: Schema.optionalKey(
                          Schema.Array(Schema.Struct({})).annotate({
                            description:
                              'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                          }),
                        ),
                        cookies: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                          }),
                        ),
                        headers: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                          }),
                        ),
                        method: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The HTTP request method e.g. GET',
                          }),
                        ),
                        queryParameters: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                          }),
                        ),
                        url: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                          }),
                        ),
                        urlPath: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                          }),
                        ),
                        urlPathPattern: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                          }),
                        ),
                        urlPattern: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                          }),
                        ),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                            headers: { 'Content-Type': { equalTo: 'application/json' } },
                            method: 'POST',
                            url: '/some/thing',
                          },
                        ],
                      }),
                    ),
                    requiredScenarioState: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The required state of the scenario in order for this stub to be matched.',
                      }),
                    ),
                    response: Schema.optionalKey(
                      Schema.Struct({
                        additionalProxyRequestHeaders: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'Extra request headers to send when proxying to another host.',
                          }),
                        ),
                        base64Body: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                          }),
                        ),
                        body: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                          }),
                        ),
                        bodyFileName: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                          }),
                        ),
                        delayDistribution: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              median: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              sigma: Schema.optionalKey(Schema.Number),
                              type: Schema.optionalKey(Schema.Literal('lognormal')),
                            }).annotate({
                              description: 'Log normal randomly distributed response delay.',
                            }),
                            Schema.Struct({
                              lower: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              type: Schema.optionalKey(Schema.Literal('uniform')),
                              upper: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            }).annotate({
                              description: 'Uniformly distributed random response delay.',
                            }),
                          ]).annotate({
                            description:
                              'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                          }),
                        ),
                        fault: Schema.optionalKey(
                          Schema.Literals([
                            'CONNECTION_RESET_BY_PEER',
                            'EMPTY_RESPONSE',
                            'MALFORMED_RESPONSE_CHUNK',
                            'RANDOM_DATA_THEN_CLOSE',
                          ]).annotate({
                            description: 'The fault to apply (instead of a full, valid response).',
                          }),
                        ),
                        fixedDelayMilliseconds: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'Number of milliseconds to delay be before sending the response.',
                          }),
                        ),
                        fromConfiguredStub: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                          }),
                        ),
                        headers: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description: 'Map of response headers to send',
                          }),
                        ),
                        jsonBody: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                          }),
                        ),
                        proxyBaseUrl: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The base URL of the target to proxy matching requests to.',
                          }),
                        ),
                        status: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'The HTTP status code to be returned',
                          }),
                        ),
                        statusMessage: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The HTTP status message to be returned',
                          }),
                        ),
                        transformerParameters: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description: 'Parameters to apply to response transformers.',
                          }),
                        ),
                        transformers: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description: 'List of names of transformers to apply to this response.',
                          }),
                        ),
                      }),
                    ),
                    scenarioName: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The name of the scenario that this stub mapping is part of',
                      }),
                    ),
                    uuid: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Alias for the id' }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'id',
                        'metadata',
                        'name',
                        'newScenarioState',
                        'persistent',
                        'postServeActions',
                        'priority',
                        'request',
                        'requiredScenarioState',
                        'response',
                        'scenarioName',
                        'uuid',
                      ].includes(key),
                    ),
                  ),
                ),
              ),
            ),
            meta: Schema.optionalKey(
              Schema.Struct({
                total: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [4] }),
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['mappings', 'meta'].includes(key)),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminMappings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({ description: "This stub mapping's unique identifier" }),
            ),
            metadata: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: "The stub mapping's name" }),
            ),
            newScenarioState: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The new state for the scenario to be updated to after this stub is served.',
              }),
            ),
            persistent: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
              }),
            ),
            postServeActions: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'A map of the names of post serve action extensions to trigger and their parameters.',
              }),
            ),
            priority: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                description: "This stub mapping's priority relative to others. 1 is highest.",
              }),
            ),
            request: Schema.optionalKey(
              Schema.Struct({
                basicAuthCredentials: Schema.optionalKey(
                  Schema.Struct({ password: Schema.String, username: Schema.String }).annotate({
                    description: 'Pre-emptive basic auth credentials to match against',
                  }),
                ),
                bodyPatterns: Schema.optionalKey(
                  Schema.Array(Schema.Struct({})).annotate({
                    description:
                      'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                cookies: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                headers: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                method: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The HTTP request method e.g. GET' }),
                ),
                queryParameters: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
                urlPath: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
                urlPathPattern: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
                urlPattern: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
              }).annotate({
                jsonSchemaExamples: [
                  {
                    bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                    headers: { 'Content-Type': { equalTo: 'application/json' } },
                    method: 'POST',
                    url: '/some/thing',
                  },
                ],
              }),
            ),
            requiredScenarioState: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The required state of the scenario in order for this stub to be matched.',
              }),
            ),
            response: Schema.optionalKey(
              Schema.Struct({
                additionalProxyRequestHeaders: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description: 'Extra request headers to send when proxying to another host.',
                  }),
                ),
                base64Body: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                body: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                bodyFileName: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                delayDistribution: Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      median: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      sigma: Schema.optionalKey(Schema.Number),
                      type: Schema.optionalKey(Schema.Literal('lognormal')),
                    }).annotate({ description: 'Log normal randomly distributed response delay.' }),
                    Schema.Struct({
                      lower: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.optionalKey(Schema.Literal('uniform')),
                      upper: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }).annotate({ description: 'Uniformly distributed random response delay.' }),
                  ]).annotate({
                    description:
                      'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                  }),
                ),
                fault: Schema.optionalKey(
                  Schema.Literals([
                    'CONNECTION_RESET_BY_PEER',
                    'EMPTY_RESPONSE',
                    'MALFORMED_RESPONSE_CHUNK',
                    'RANDOM_DATA_THEN_CLOSE',
                  ]).annotate({
                    description: 'The fault to apply (instead of a full, valid response).',
                  }),
                ),
                fixedDelayMilliseconds: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of milliseconds to delay be before sending the response.',
                  }),
                ),
                fromConfiguredStub: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                  }),
                ),
                headers: Schema.optionalKey(
                  Schema.Struct({}).annotate({ description: 'Map of response headers to send' }),
                ),
                jsonBody: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                proxyBaseUrl: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The base URL of the target to proxy matching requests to.',
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The HTTP status code to be returned',
                  }),
                ),
                statusMessage: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The HTTP status message to be returned' }),
                ),
                transformerParameters: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description: 'Parameters to apply to response transformers.',
                  }),
                ),
                transformers: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'List of names of transformers to apply to this response.',
                  }),
                ),
              }),
            ),
            scenarioName: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The name of the scenario that this stub mapping is part of',
              }),
            ),
            uuid: Schema.optionalKey(Schema.String.annotate({ description: 'Alias for the id' })),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'metadata',
                'name',
                'newScenarioState',
                'persistent',
                'postServeActions',
                'priority',
                'request',
                'requiredScenarioState',
                'response',
                'scenarioName',
                'uuid',
              ].includes(key),
            ),
          ),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({ description: "This stub mapping's unique identifier" }),
            ),
            metadata: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: "The stub mapping's name" }),
            ),
            newScenarioState: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The new state for the scenario to be updated to after this stub is served.',
              }),
            ),
            persistent: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
              }),
            ),
            postServeActions: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'A map of the names of post serve action extensions to trigger and their parameters.',
              }),
            ),
            priority: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                description: "This stub mapping's priority relative to others. 1 is highest.",
              }),
            ),
            request: Schema.optionalKey(
              Schema.Struct({
                basicAuthCredentials: Schema.optionalKey(
                  Schema.Struct({ password: Schema.String, username: Schema.String }).annotate({
                    description: 'Pre-emptive basic auth credentials to match against',
                  }),
                ),
                bodyPatterns: Schema.optionalKey(
                  Schema.Array(Schema.Struct({})).annotate({
                    description:
                      'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                cookies: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                headers: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                method: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The HTTP request method e.g. GET' }),
                ),
                queryParameters: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
                urlPath: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
                urlPathPattern: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
                urlPattern: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
              }).annotate({
                jsonSchemaExamples: [
                  {
                    bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                    headers: { 'Content-Type': { equalTo: 'application/json' } },
                    method: 'POST',
                    url: '/some/thing',
                  },
                ],
              }),
            ),
            requiredScenarioState: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The required state of the scenario in order for this stub to be matched.',
              }),
            ),
            response: Schema.optionalKey(
              Schema.Struct({
                additionalProxyRequestHeaders: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description: 'Extra request headers to send when proxying to another host.',
                  }),
                ),
                base64Body: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                body: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                bodyFileName: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                delayDistribution: Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      median: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      sigma: Schema.optionalKey(Schema.Number),
                      type: Schema.optionalKey(Schema.Literal('lognormal')),
                    }).annotate({ description: 'Log normal randomly distributed response delay.' }),
                    Schema.Struct({
                      lower: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.optionalKey(Schema.Literal('uniform')),
                      upper: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }).annotate({ description: 'Uniformly distributed random response delay.' }),
                  ]).annotate({
                    description:
                      'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                  }),
                ),
                fault: Schema.optionalKey(
                  Schema.Literals([
                    'CONNECTION_RESET_BY_PEER',
                    'EMPTY_RESPONSE',
                    'MALFORMED_RESPONSE_CHUNK',
                    'RANDOM_DATA_THEN_CLOSE',
                  ]).annotate({
                    description: 'The fault to apply (instead of a full, valid response).',
                  }),
                ),
                fixedDelayMilliseconds: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of milliseconds to delay be before sending the response.',
                  }),
                ),
                fromConfiguredStub: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                  }),
                ),
                headers: Schema.optionalKey(
                  Schema.Struct({}).annotate({ description: 'Map of response headers to send' }),
                ),
                jsonBody: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                proxyBaseUrl: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The base URL of the target to proxy matching requests to.',
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The HTTP status code to be returned',
                  }),
                ),
                statusMessage: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The HTTP status message to be returned' }),
                ),
                transformerParameters: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description: 'Parameters to apply to response transformers.',
                  }),
                ),
                transformers: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'List of names of transformers to apply to this response.',
                  }),
                ),
              }),
            ),
            scenarioName: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The name of the scenario that this stub mapping is part of',
              }),
            ),
            uuid: Schema.optionalKey(Schema.String.annotate({ description: 'Alias for the id' })),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'metadata',
                'name',
                'newScenarioState',
                'persistent',
                'postServeActions',
                'priority',
                'request',
                'requiredScenarioState',
                'response',
                'scenarioName',
                'uuid',
              ].includes(key),
            ),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminMappings: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminMappingsFindByMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            caseInsensitive: Schema.optionalKey(Schema.Boolean),
            equalTo: Schema.Boolean,
          }),
          Schema.Struct({ contains: Schema.String }),
          Schema.Struct({ matches: Schema.String }),
          Schema.Struct({ doesNotMatch: Schema.String }),
          Schema.Struct({ equalToJson: Schema.String }),
          Schema.Struct({
            ignoreArrayOrder: Schema.optionalKey(Schema.Boolean),
            ignoreExtraElements: Schema.optionalKey(Schema.Boolean),
            matchesJsonPath: Schema.String,
          }),
          Schema.Struct({ equalToXml: Schema.String }),
          Schema.Struct({
            matchesXpath: Schema.String,
            namespaces: Schema.optionalKey(Schema.Struct({})),
            valuePattern: Schema.optionalKey(Schema.Struct({})),
          }),
        ]),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            mappings: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "This stub mapping's unique identifier",
                      }),
                    ),
                    metadata: Schema.optionalKey(
                      Schema.Struct({}).annotate({
                        description:
                          'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: "The stub mapping's name" }),
                    ),
                    newScenarioState: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The new state for the scenario to be updated to after this stub is served.',
                      }),
                    ),
                    persistent: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                      }),
                    ),
                    postServeActions: Schema.optionalKey(
                      Schema.Struct({}).annotate({
                        description:
                          'A map of the names of post serve action extensions to trigger and their parameters.',
                      }),
                    ),
                    priority: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1),
                      ).annotate({
                        description:
                          "This stub mapping's priority relative to others. 1 is highest.",
                      }),
                    ),
                    request: Schema.optionalKey(
                      Schema.Struct({
                        basicAuthCredentials: Schema.optionalKey(
                          Schema.Struct({
                            password: Schema.String,
                            username: Schema.String,
                          }).annotate({
                            description: 'Pre-emptive basic auth credentials to match against',
                          }),
                        ),
                        bodyPatterns: Schema.optionalKey(
                          Schema.Array(Schema.Struct({})).annotate({
                            description:
                              'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                          }),
                        ),
                        cookies: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                          }),
                        ),
                        headers: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                          }),
                        ),
                        method: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The HTTP request method e.g. GET',
                          }),
                        ),
                        queryParameters: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                          }),
                        ),
                        url: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                          }),
                        ),
                        urlPath: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                          }),
                        ),
                        urlPathPattern: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                          }),
                        ),
                        urlPattern: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                          }),
                        ),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                            headers: { 'Content-Type': { equalTo: 'application/json' } },
                            method: 'POST',
                            url: '/some/thing',
                          },
                        ],
                      }),
                    ),
                    requiredScenarioState: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The required state of the scenario in order for this stub to be matched.',
                      }),
                    ),
                    response: Schema.optionalKey(
                      Schema.Struct({
                        additionalProxyRequestHeaders: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'Extra request headers to send when proxying to another host.',
                          }),
                        ),
                        base64Body: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                          }),
                        ),
                        body: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                          }),
                        ),
                        bodyFileName: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                          }),
                        ),
                        delayDistribution: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              median: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              sigma: Schema.optionalKey(Schema.Number),
                              type: Schema.optionalKey(Schema.Literal('lognormal')),
                            }).annotate({
                              description: 'Log normal randomly distributed response delay.',
                            }),
                            Schema.Struct({
                              lower: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              type: Schema.optionalKey(Schema.Literal('uniform')),
                              upper: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            }).annotate({
                              description: 'Uniformly distributed random response delay.',
                            }),
                          ]).annotate({
                            description:
                              'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                          }),
                        ),
                        fault: Schema.optionalKey(
                          Schema.Literals([
                            'CONNECTION_RESET_BY_PEER',
                            'EMPTY_RESPONSE',
                            'MALFORMED_RESPONSE_CHUNK',
                            'RANDOM_DATA_THEN_CLOSE',
                          ]).annotate({
                            description: 'The fault to apply (instead of a full, valid response).',
                          }),
                        ),
                        fixedDelayMilliseconds: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'Number of milliseconds to delay be before sending the response.',
                          }),
                        ),
                        fromConfiguredStub: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                          }),
                        ),
                        headers: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description: 'Map of response headers to send',
                          }),
                        ),
                        jsonBody: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                          }),
                        ),
                        proxyBaseUrl: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The base URL of the target to proxy matching requests to.',
                          }),
                        ),
                        status: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'The HTTP status code to be returned',
                          }),
                        ),
                        statusMessage: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The HTTP status message to be returned',
                          }),
                        ),
                        transformerParameters: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description: 'Parameters to apply to response transformers.',
                          }),
                        ),
                        transformers: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description: 'List of names of transformers to apply to this response.',
                          }),
                        ),
                      }),
                    ),
                    scenarioName: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The name of the scenario that this stub mapping is part of',
                      }),
                    ),
                    uuid: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Alias for the id' }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'id',
                        'metadata',
                        'name',
                        'newScenarioState',
                        'persistent',
                        'postServeActions',
                        'priority',
                        'request',
                        'requiredScenarioState',
                        'response',
                        'scenarioName',
                        'uuid',
                      ].includes(key),
                    ),
                  ),
                ),
              ),
            ),
            meta: Schema.optionalKey(
              Schema.Struct({
                total: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [4] }),
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['mappings', 'meta'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminMappingsImport: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminMappingsRemoveByMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            caseInsensitive: Schema.optionalKey(Schema.Boolean),
            equalTo: Schema.Boolean,
          }),
          Schema.Struct({ contains: Schema.String }),
          Schema.Struct({ matches: Schema.String }),
          Schema.Struct({ doesNotMatch: Schema.String }),
          Schema.Struct({ equalToJson: Schema.String }),
          Schema.Struct({
            ignoreArrayOrder: Schema.optionalKey(Schema.Boolean),
            ignoreExtraElements: Schema.optionalKey(Schema.Boolean),
            matchesJsonPath: Schema.String,
          }),
          Schema.Struct({ equalToXml: Schema.String }),
          Schema.Struct({
            matchesXpath: Schema.String,
            namespaces: Schema.optionalKey(Schema.Struct({})),
            valuePattern: Schema.optionalKey(Schema.Struct({})),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminMappingsReset: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminMappingsSave: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminMappingsStubMappingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ stubMappingId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({ description: "This stub mapping's unique identifier" }),
            ),
            metadata: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: "The stub mapping's name" }),
            ),
            newScenarioState: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The new state for the scenario to be updated to after this stub is served.',
              }),
            ),
            persistent: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
              }),
            ),
            postServeActions: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'A map of the names of post serve action extensions to trigger and their parameters.',
              }),
            ),
            priority: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                description: "This stub mapping's priority relative to others. 1 is highest.",
              }),
            ),
            request: Schema.optionalKey(
              Schema.Struct({
                basicAuthCredentials: Schema.optionalKey(
                  Schema.Struct({ password: Schema.String, username: Schema.String }).annotate({
                    description: 'Pre-emptive basic auth credentials to match against',
                  }),
                ),
                bodyPatterns: Schema.optionalKey(
                  Schema.Array(Schema.Struct({})).annotate({
                    description:
                      'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                cookies: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                headers: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                method: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The HTTP request method e.g. GET' }),
                ),
                queryParameters: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
                urlPath: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
                urlPathPattern: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
                urlPattern: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
              }).annotate({
                jsonSchemaExamples: [
                  {
                    bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                    headers: { 'Content-Type': { equalTo: 'application/json' } },
                    method: 'POST',
                    url: '/some/thing',
                  },
                ],
              }),
            ),
            requiredScenarioState: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The required state of the scenario in order for this stub to be matched.',
              }),
            ),
            response: Schema.optionalKey(
              Schema.Struct({
                additionalProxyRequestHeaders: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description: 'Extra request headers to send when proxying to another host.',
                  }),
                ),
                base64Body: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                body: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                bodyFileName: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                delayDistribution: Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      median: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      sigma: Schema.optionalKey(Schema.Number),
                      type: Schema.optionalKey(Schema.Literal('lognormal')),
                    }).annotate({ description: 'Log normal randomly distributed response delay.' }),
                    Schema.Struct({
                      lower: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.optionalKey(Schema.Literal('uniform')),
                      upper: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }).annotate({ description: 'Uniformly distributed random response delay.' }),
                  ]).annotate({
                    description:
                      'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                  }),
                ),
                fault: Schema.optionalKey(
                  Schema.Literals([
                    'CONNECTION_RESET_BY_PEER',
                    'EMPTY_RESPONSE',
                    'MALFORMED_RESPONSE_CHUNK',
                    'RANDOM_DATA_THEN_CLOSE',
                  ]).annotate({
                    description: 'The fault to apply (instead of a full, valid response).',
                  }),
                ),
                fixedDelayMilliseconds: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of milliseconds to delay be before sending the response.',
                  }),
                ),
                fromConfiguredStub: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                  }),
                ),
                headers: Schema.optionalKey(
                  Schema.Struct({}).annotate({ description: 'Map of response headers to send' }),
                ),
                jsonBody: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                proxyBaseUrl: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The base URL of the target to proxy matching requests to.',
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The HTTP status code to be returned',
                  }),
                ),
                statusMessage: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The HTTP status message to be returned' }),
                ),
                transformerParameters: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description: 'Parameters to apply to response transformers.',
                  }),
                ),
                transformers: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'List of names of transformers to apply to this response.',
                  }),
                ),
              }),
            ),
            scenarioName: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The name of the scenario that this stub mapping is part of',
              }),
            ),
            uuid: Schema.optionalKey(Schema.String.annotate({ description: 'Alias for the id' })),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'metadata',
                'name',
                'newScenarioState',
                'persistent',
                'postServeActions',
                'priority',
                'request',
                'requiredScenarioState',
                'response',
                'scenarioName',
                'uuid',
              ].includes(key),
            ),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminMappingsStubMappingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stubMappingId: Schema.String,
          id: Schema.optionalKey(
            Schema.String.annotate({ description: "This stub mapping's unique identifier" }),
          ),
          metadata: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: "The stub mapping's name" }),
          ),
          newScenarioState: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The new state for the scenario to be updated to after this stub is served.',
            }),
          ),
          persistent: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
            }),
          ),
          postServeActions: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'A map of the names of post serve action extensions to trigger and their parameters.',
            }),
          ),
          priority: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description: "This stub mapping's priority relative to others. 1 is highest.",
            }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              basicAuthCredentials: Schema.optionalKey(
                Schema.Struct({ password: Schema.String, username: Schema.String }).annotate({
                  description: 'Pre-emptive basic auth credentials to match against',
                }),
              ),
              bodyPatterns: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                }),
              ),
              cookies: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                }),
              ),
              headers: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                }),
              ),
              method: Schema.optionalKey(
                Schema.String.annotate({ description: 'The HTTP request method e.g. GET' }),
              ),
              queryParameters: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                }),
              ),
              urlPath: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                }),
              ),
              urlPathPattern: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                }),
              ),
              urlPattern: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                }),
              ),
            }).annotate({
              jsonSchemaExamples: [
                {
                  bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                  headers: { 'Content-Type': { equalTo: 'application/json' } },
                  method: 'POST',
                  url: '/some/thing',
                },
              ],
            }),
          ),
          requiredScenarioState: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The required state of the scenario in order for this stub to be matched.',
            }),
          ),
          response: Schema.optionalKey(
            Schema.Struct({
              additionalProxyRequestHeaders: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description: 'Extra request headers to send when proxying to another host.',
                }),
              ),
              base64Body: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                }),
              ),
              body: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                }),
              ),
              bodyFileName: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                }),
              ),
              delayDistribution: Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    median: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    sigma: Schema.optionalKey(Schema.Number),
                    type: Schema.optionalKey(Schema.Literal('lognormal')),
                  }).annotate({ description: 'Log normal randomly distributed response delay.' }),
                  Schema.Struct({
                    lower: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    type: Schema.optionalKey(Schema.Literal('uniform')),
                    upper: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }).annotate({ description: 'Uniformly distributed random response delay.' }),
                ]).annotate({
                  description:
                    'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                }),
              ),
              fault: Schema.optionalKey(
                Schema.Literals([
                  'CONNECTION_RESET_BY_PEER',
                  'EMPTY_RESPONSE',
                  'MALFORMED_RESPONSE_CHUNK',
                  'RANDOM_DATA_THEN_CLOSE',
                ]).annotate({
                  description: 'The fault to apply (instead of a full, valid response).',
                }),
              ),
              fixedDelayMilliseconds: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of milliseconds to delay be before sending the response.',
                }),
              ),
              fromConfiguredStub: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                }),
              ),
              headers: Schema.optionalKey(
                Schema.Struct({}).annotate({ description: 'Map of response headers to send' }),
              ),
              jsonBody: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                }),
              ),
              proxyBaseUrl: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The base URL of the target to proxy matching requests to.',
                }),
              ),
              status: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The HTTP status code to be returned',
                }),
              ),
              statusMessage: Schema.optionalKey(
                Schema.String.annotate({ description: 'The HTTP status message to be returned' }),
              ),
              transformerParameters: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description: 'Parameters to apply to response transformers.',
                }),
              ),
              transformers: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'List of names of transformers to apply to this response.',
                }),
              ),
            }),
          ),
          scenarioName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the scenario that this stub mapping is part of',
            }),
          ),
          uuid: Schema.optionalKey(Schema.String.annotate({ description: 'Alias for the id' })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({ description: "This stub mapping's unique identifier" }),
            ),
            metadata: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: "The stub mapping's name" }),
            ),
            newScenarioState: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The new state for the scenario to be updated to after this stub is served.',
              }),
            ),
            persistent: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
              }),
            ),
            postServeActions: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'A map of the names of post serve action extensions to trigger and their parameters.',
              }),
            ),
            priority: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                description: "This stub mapping's priority relative to others. 1 is highest.",
              }),
            ),
            request: Schema.optionalKey(
              Schema.Struct({
                basicAuthCredentials: Schema.optionalKey(
                  Schema.Struct({ password: Schema.String, username: Schema.String }).annotate({
                    description: 'Pre-emptive basic auth credentials to match against',
                  }),
                ),
                bodyPatterns: Schema.optionalKey(
                  Schema.Array(Schema.Struct({})).annotate({
                    description:
                      'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                cookies: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                headers: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                method: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The HTTP request method e.g. GET' }),
                ),
                queryParameters: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
                urlPath: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
                urlPathPattern: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
                urlPattern: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
              }).annotate({
                jsonSchemaExamples: [
                  {
                    bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                    headers: { 'Content-Type': { equalTo: 'application/json' } },
                    method: 'POST',
                    url: '/some/thing',
                  },
                ],
              }),
            ),
            requiredScenarioState: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The required state of the scenario in order for this stub to be matched.',
              }),
            ),
            response: Schema.optionalKey(
              Schema.Struct({
                additionalProxyRequestHeaders: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description: 'Extra request headers to send when proxying to another host.',
                  }),
                ),
                base64Body: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                body: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                bodyFileName: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                delayDistribution: Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      median: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      sigma: Schema.optionalKey(Schema.Number),
                      type: Schema.optionalKey(Schema.Literal('lognormal')),
                    }).annotate({ description: 'Log normal randomly distributed response delay.' }),
                    Schema.Struct({
                      lower: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.optionalKey(Schema.Literal('uniform')),
                      upper: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }).annotate({ description: 'Uniformly distributed random response delay.' }),
                  ]).annotate({
                    description:
                      'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                  }),
                ),
                fault: Schema.optionalKey(
                  Schema.Literals([
                    'CONNECTION_RESET_BY_PEER',
                    'EMPTY_RESPONSE',
                    'MALFORMED_RESPONSE_CHUNK',
                    'RANDOM_DATA_THEN_CLOSE',
                  ]).annotate({
                    description: 'The fault to apply (instead of a full, valid response).',
                  }),
                ),
                fixedDelayMilliseconds: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of milliseconds to delay be before sending the response.',
                  }),
                ),
                fromConfiguredStub: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                  }),
                ),
                headers: Schema.optionalKey(
                  Schema.Struct({}).annotate({ description: 'Map of response headers to send' }),
                ),
                jsonBody: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                proxyBaseUrl: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The base URL of the target to proxy matching requests to.',
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The HTTP status code to be returned',
                  }),
                ),
                statusMessage: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The HTTP status message to be returned' }),
                ),
                transformerParameters: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description: 'Parameters to apply to response transformers.',
                  }),
                ),
                transformers: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'List of names of transformers to apply to this response.',
                  }),
                ),
              }),
            ),
            scenarioName: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The name of the scenario that this stub mapping is part of',
              }),
            ),
            uuid: Schema.optionalKey(Schema.String.annotate({ description: 'Alias for the id' })),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'metadata',
                'name',
                'newScenarioState',
                'persistent',
                'postServeActions',
                'priority',
                'request',
                'requiredScenarioState',
                'response',
                'scenarioName',
                'uuid',
              ].includes(key),
            ),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminMappingsStubMappingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ stubMappingId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminNearMissesRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          absoluteUrl: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The full URL to match against',
              jsonSchemaExamples: ['http://localhost:56738/received-request/2'],
            }),
          ),
          body: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Body string to match against',
              jsonSchemaExamples: ['Hello world'],
            }),
          ),
          cookies: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              jsonSchemaExamples: [{}],
            }),
          ),
          headers: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              jsonSchemaExamples: [
                {
                  Connection: 'keep-alive',
                  Host: 'localhost:56738',
                  'User-Agent': 'Apache-HttpClient/4.5.1 (Java/1.7.0_51)',
                },
              ],
            }),
          ),
          method: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The HTTP request method',
              jsonSchemaExamples: ['GET'],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The path and query to match exactly against',
              jsonSchemaExamples: ['/received-request/2'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nearMisses: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                absoluteUrl: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The full URL to match against',
                    jsonSchemaExamples: ['http://localhost:56738/received-request/2'],
                  }),
                ),
                body: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Body string to match against',
                    jsonSchemaExamples: ['Hello world'],
                  }),
                ),
                cookies: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    jsonSchemaExamples: [{}],
                  }),
                ),
                headers: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    jsonSchemaExamples: [
                      {
                        Connection: 'keep-alive',
                        Host: 'localhost:56738',
                        'User-Agent': 'Apache-HttpClient/4.5.1 (Java/1.7.0_51)',
                      },
                    ],
                  }),
                ),
                method: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The HTTP request method',
                    jsonSchemaExamples: ['GET'],
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The path and query to match exactly against',
                    jsonSchemaExamples: ['/received-request/2'],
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
  postAdminNearMissesRequestPattern: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          basicAuthCredentials: Schema.optionalKey(
            Schema.Struct({ password: Schema.String, username: Schema.String }).annotate({
              description: 'Pre-emptive basic auth credentials to match against',
            }),
          ),
          bodyPatterns: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          cookies: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          headers: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          method: Schema.optionalKey(
            Schema.String.annotate({ description: 'The HTTP request method e.g. GET' }),
          ),
          queryParameters: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
          urlPath: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
          urlPathPattern: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
          urlPattern: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
              headers: { 'Content-Type': { equalTo: 'application/json' } },
              method: 'POST',
              url: '/some/thing',
            },
          ],
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nearMisses: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                absoluteUrl: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The full URL to match against',
                    jsonSchemaExamples: ['http://localhost:56738/received-request/2'],
                  }),
                ),
                body: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Body string to match against',
                    jsonSchemaExamples: ['Hello world'],
                  }),
                ),
                cookies: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    jsonSchemaExamples: [{}],
                  }),
                ),
                headers: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    jsonSchemaExamples: [
                      {
                        Connection: 'keep-alive',
                        Host: 'localhost:56738',
                        'User-Agent': 'Apache-HttpClient/4.5.1 (Java/1.7.0_51)',
                      },
                    ],
                  }),
                ),
                method: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The HTTP request method',
                    jsonSchemaExamples: ['GET'],
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The path and query to match exactly against',
                    jsonSchemaExamples: ['/received-request/2'],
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
  postAdminRecordingsSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            captureHeaders: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.StructWithRest(
                  Schema.Struct({ caseInsensitive: Schema.optionalKey(Schema.Boolean) }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['caseInsensitive'].includes(key)),
                  ),
                ),
              ).annotate({
                description:
                  'Headers from the request to include in the generated stub mappings, mapped to parameter objects. The only parameter available is "caseInsensitive", which defaults to false',
                jsonSchemaExamples: [{ Accept: {}, 'Content-Type': { caseInsensitive: true } }],
              }),
            ),
            extractBodyCriteria: Schema.Struct({
              binarySizeThreshold: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('0')),
              ).annotate({
                description:
                  'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
                jsonSchemaExamples: ['18.2 GB'],
              }),
              textSizeThreshold: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('0')),
              ).annotate({
                description:
                  'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
                jsonSchemaExamples: ['18.2 GB'],
              }),
            }).annotate({
              description:
                'Criteria for extracting response bodies to a separate file instead of including it in the stub mapping',
              jsonSchemaExamples: [[{ binarySizeThreshold: '1 Mb', textSizeThreshold: '2 kb' }]],
            }),
            persist: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
              {
                description: 'Whether to save stub mappings to the file system or just return them',
              },
            ),
            repeatsAsScenarios: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(true)),
            ).annotate({
              description:
                'When true, duplicate requests will be added to a Scenario. When false, duplicates are discarded',
            }),
            requestBodyPattern: Schema.Union([
              Schema.Struct({
                caseInsensitive: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({
                  description:
                    'If equalTo is used, match body use case-insensitive string comparison',
                }),
                ignoreArrayOrder: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({
                  description: 'If equalToJson is used, ignore order of array elements',
                }),
                ignoreExtraElements: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({
                  description: 'If equalToJson is used, matcher ignores extra elements in objects',
                }),
                matcher: Schema.optionalKey(Schema.Literal('auto')),
              }).annotate({
                description: 'Automatically determine matcher based on content type (the default)',
              }),
              Schema.Struct({
                caseInsensitive: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'Match body using case-insensitive string comparison' }),
                matcher: Schema.optionalKey(Schema.Literal('equalTo')),
              }).annotate({ description: 'Always match request bodies using equalTo' }),
              Schema.Struct({
                ignoreArrayOrder: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({ description: 'Ignore order of array elements' }),
                ignoreExtraElements: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({ description: 'Ignore extra elements in objects' }),
                matcher: Schema.optionalKey(Schema.Literal('equalToJson')),
              }).annotate({ description: 'Always match request bodies using equalToJson' }),
              Schema.Struct({ matcher: Schema.optionalKey(Schema.Literal('equalToXml')) }).annotate(
                { description: 'Always match request bodies using equalToXml' },
              ),
            ]).annotate({
              description: 'Control the request body matcher used in generated stub mappings',
            }),
            transformerParameters: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'List of names of stub mappings transformers to apply to generated stubs',
              }),
            ),
            transformers: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Parameters to pass to stub mapping transformers',
              }),
            ),
          }).fields,
          ...Schema.Struct({
            filters: Schema.optionalKey(
              Schema.Struct({
                ...Schema.Struct({ ids: Schema.optionalKey(Schema.Array(Schema.String)) }).annotate(
                  { description: 'Filter requests for which to create stub mapping' },
                ).fields,
                ...Schema.Struct({
                  basicAuthCredentials: Schema.optionalKey(
                    Schema.Struct({ password: Schema.String, username: Schema.String }).annotate({
                      description: 'Pre-emptive basic auth credentials to match against',
                    }),
                  ),
                  bodyPatterns: Schema.optionalKey(
                    Schema.Array(Schema.Struct({})).annotate({
                      description:
                        'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    }),
                  ),
                  cookies: Schema.optionalKey(
                    Schema.Struct({}).annotate({
                      description:
                        'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    }),
                  ),
                  headers: Schema.optionalKey(
                    Schema.Struct({}).annotate({
                      description:
                        'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    }),
                  ),
                  method: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The HTTP request method e.g. GET' }),
                  ),
                  queryParameters: Schema.optionalKey(
                    Schema.Struct({}).annotate({
                      description:
                        'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    }),
                  ),
                  url: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    }),
                  ),
                  urlPath: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    }),
                  ),
                  urlPathPattern: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    }),
                  ),
                  urlPattern: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    }),
                  ),
                }).annotate({
                  jsonSchemaExamples: [
                    {
                      bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                      headers: { 'Content-Type': { equalTo: 'application/json' } },
                      method: 'POST',
                      url: '/some/thing',
                    },
                  ],
                }).fields,
              }),
            ),
          }).fields,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            mappings: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "This stub mapping's unique identifier",
                      }),
                    ),
                    metadata: Schema.optionalKey(
                      Schema.Struct({}).annotate({
                        description:
                          'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: "The stub mapping's name" }),
                    ),
                    newScenarioState: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The new state for the scenario to be updated to after this stub is served.',
                      }),
                    ),
                    persistent: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                      }),
                    ),
                    postServeActions: Schema.optionalKey(
                      Schema.Struct({}).annotate({
                        description:
                          'A map of the names of post serve action extensions to trigger and their parameters.',
                      }),
                    ),
                    priority: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1),
                      ).annotate({
                        description:
                          "This stub mapping's priority relative to others. 1 is highest.",
                      }),
                    ),
                    request: Schema.optionalKey(
                      Schema.Struct({
                        basicAuthCredentials: Schema.optionalKey(
                          Schema.Struct({
                            password: Schema.String,
                            username: Schema.String,
                          }).annotate({
                            description: 'Pre-emptive basic auth credentials to match against',
                          }),
                        ),
                        bodyPatterns: Schema.optionalKey(
                          Schema.Array(Schema.Struct({})).annotate({
                            description:
                              'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                          }),
                        ),
                        cookies: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                          }),
                        ),
                        headers: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                          }),
                        ),
                        method: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The HTTP request method e.g. GET',
                          }),
                        ),
                        queryParameters: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                          }),
                        ),
                        url: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                          }),
                        ),
                        urlPath: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                          }),
                        ),
                        urlPathPattern: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                          }),
                        ),
                        urlPattern: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                          }),
                        ),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                            headers: { 'Content-Type': { equalTo: 'application/json' } },
                            method: 'POST',
                            url: '/some/thing',
                          },
                        ],
                      }),
                    ),
                    requiredScenarioState: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The required state of the scenario in order for this stub to be matched.',
                      }),
                    ),
                    response: Schema.optionalKey(
                      Schema.Struct({
                        additionalProxyRequestHeaders: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'Extra request headers to send when proxying to another host.',
                          }),
                        ),
                        base64Body: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                          }),
                        ),
                        body: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                          }),
                        ),
                        bodyFileName: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                          }),
                        ),
                        delayDistribution: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              median: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              sigma: Schema.optionalKey(Schema.Number),
                              type: Schema.optionalKey(Schema.Literal('lognormal')),
                            }).annotate({
                              description: 'Log normal randomly distributed response delay.',
                            }),
                            Schema.Struct({
                              lower: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              type: Schema.optionalKey(Schema.Literal('uniform')),
                              upper: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            }).annotate({
                              description: 'Uniformly distributed random response delay.',
                            }),
                          ]).annotate({
                            description:
                              'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                          }),
                        ),
                        fault: Schema.optionalKey(
                          Schema.Literals([
                            'CONNECTION_RESET_BY_PEER',
                            'EMPTY_RESPONSE',
                            'MALFORMED_RESPONSE_CHUNK',
                            'RANDOM_DATA_THEN_CLOSE',
                          ]).annotate({
                            description: 'The fault to apply (instead of a full, valid response).',
                          }),
                        ),
                        fixedDelayMilliseconds: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'Number of milliseconds to delay be before sending the response.',
                          }),
                        ),
                        fromConfiguredStub: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                          }),
                        ),
                        headers: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description: 'Map of response headers to send',
                          }),
                        ),
                        jsonBody: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                          }),
                        ),
                        proxyBaseUrl: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The base URL of the target to proxy matching requests to.',
                          }),
                        ),
                        status: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'The HTTP status code to be returned',
                          }),
                        ),
                        statusMessage: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The HTTP status message to be returned',
                          }),
                        ),
                        transformerParameters: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description: 'Parameters to apply to response transformers.',
                          }),
                        ),
                        transformers: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description: 'List of names of transformers to apply to this response.',
                          }),
                        ),
                      }),
                    ),
                    scenarioName: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The name of the scenario that this stub mapping is part of',
                      }),
                    ),
                    uuid: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Alias for the id' }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'id',
                        'metadata',
                        'name',
                        'newScenarioState',
                        'persistent',
                        'postServeActions',
                        'priority',
                        'request',
                        'requiredScenarioState',
                        'response',
                        'scenarioName',
                        'uuid',
                      ].includes(key),
                    ),
                  ),
                ),
              ),
            ),
            meta: Schema.optionalKey(
              Schema.Struct({
                total: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [4] }),
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['mappings', 'meta'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRecordingsStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            captureHeaders: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.StructWithRest(
                  Schema.Struct({ caseInsensitive: Schema.optionalKey(Schema.Boolean) }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['caseInsensitive'].includes(key)),
                  ),
                ),
              ).annotate({
                description:
                  'Headers from the request to include in the generated stub mappings, mapped to parameter objects. The only parameter available is "caseInsensitive", which defaults to false',
                jsonSchemaExamples: [{ Accept: {}, 'Content-Type': { caseInsensitive: true } }],
              }),
            ),
            extractBodyCriteria: Schema.Struct({
              binarySizeThreshold: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('0')),
              ).annotate({
                description:
                  'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
                jsonSchemaExamples: ['18.2 GB'],
              }),
              textSizeThreshold: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('0')),
              ).annotate({
                description:
                  'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
                jsonSchemaExamples: ['18.2 GB'],
              }),
            }).annotate({
              description:
                'Criteria for extracting response bodies to a separate file instead of including it in the stub mapping',
              jsonSchemaExamples: [[{ binarySizeThreshold: '1 Mb', textSizeThreshold: '2 kb' }]],
            }),
            persist: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
              {
                description: 'Whether to save stub mappings to the file system or just return them',
              },
            ),
            repeatsAsScenarios: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(true)),
            ).annotate({
              description:
                'When true, duplicate requests will be added to a Scenario. When false, duplicates are discarded',
            }),
            requestBodyPattern: Schema.Union([
              Schema.Struct({
                caseInsensitive: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({
                  description:
                    'If equalTo is used, match body use case-insensitive string comparison',
                }),
                ignoreArrayOrder: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({
                  description: 'If equalToJson is used, ignore order of array elements',
                }),
                ignoreExtraElements: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({
                  description: 'If equalToJson is used, matcher ignores extra elements in objects',
                }),
                matcher: Schema.optionalKey(Schema.Literal('auto')),
              }).annotate({
                description: 'Automatically determine matcher based on content type (the default)',
              }),
              Schema.Struct({
                caseInsensitive: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'Match body using case-insensitive string comparison' }),
                matcher: Schema.optionalKey(Schema.Literal('equalTo')),
              }).annotate({ description: 'Always match request bodies using equalTo' }),
              Schema.Struct({
                ignoreArrayOrder: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({ description: 'Ignore order of array elements' }),
                ignoreExtraElements: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({ description: 'Ignore extra elements in objects' }),
                matcher: Schema.optionalKey(Schema.Literal('equalToJson')),
              }).annotate({ description: 'Always match request bodies using equalToJson' }),
              Schema.Struct({ matcher: Schema.optionalKey(Schema.Literal('equalToXml')) }).annotate(
                { description: 'Always match request bodies using equalToXml' },
              ),
            ]).annotate({
              description: 'Control the request body matcher used in generated stub mappings',
            }),
            transformerParameters: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'List of names of stub mappings transformers to apply to generated stubs',
              }),
            ),
            transformers: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Parameters to pass to stub mapping transformers',
              }),
            ),
          }).fields,
          ...Schema.Struct({
            filters: Schema.optionalKey(
              Schema.Struct({
                basicAuthCredentials: Schema.optionalKey(
                  Schema.Struct({ password: Schema.String, username: Schema.String }).annotate({
                    description: 'Pre-emptive basic auth credentials to match against',
                  }),
                ),
                bodyPatterns: Schema.optionalKey(
                  Schema.Array(Schema.Struct({})).annotate({
                    description:
                      'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                cookies: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                headers: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                method: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The HTTP request method e.g. GET' }),
                ),
                queryParameters: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
                urlPath: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
                urlPathPattern: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
                urlPattern: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
              })
                .annotate({
                  jsonSchemaExamples: [
                    {
                      bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                      headers: { 'Content-Type': { equalTo: 'application/json' } },
                      method: 'POST',
                      url: '/some/thing',
                    },
                  ],
                })
                .check(
                  Schema.makeFilter((input) =>
                    Schema.is(
                      Schema.Unknown.annotate({
                        description: 'Filter requests for which to create stub mapping',
                      }),
                    )(input),
                  ),
                ),
            ),
            targetBaseUrl: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Target URL when using the record and playback API',
                jsonSchemaExamples: ['http://example.mocklab.io'],
              }),
            ),
          }).fields,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRecordingsStatus: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Literals(['NeverStarted', 'Recording', 'Stopped']).annotate({
              jsonSchemaExamples: ['Stopped'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRecordingsStop: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            mappings: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "This stub mapping's unique identifier",
                      }),
                    ),
                    metadata: Schema.optionalKey(
                      Schema.Struct({}).annotate({
                        description:
                          'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: "The stub mapping's name" }),
                    ),
                    newScenarioState: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The new state for the scenario to be updated to after this stub is served.',
                      }),
                    ),
                    persistent: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                      }),
                    ),
                    postServeActions: Schema.optionalKey(
                      Schema.Struct({}).annotate({
                        description:
                          'A map of the names of post serve action extensions to trigger and their parameters.',
                      }),
                    ),
                    priority: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1),
                      ).annotate({
                        description:
                          "This stub mapping's priority relative to others. 1 is highest.",
                      }),
                    ),
                    request: Schema.optionalKey(
                      Schema.Struct({
                        basicAuthCredentials: Schema.optionalKey(
                          Schema.Struct({
                            password: Schema.String,
                            username: Schema.String,
                          }).annotate({
                            description: 'Pre-emptive basic auth credentials to match against',
                          }),
                        ),
                        bodyPatterns: Schema.optionalKey(
                          Schema.Array(Schema.Struct({})).annotate({
                            description:
                              'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                          }),
                        ),
                        cookies: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                          }),
                        ),
                        headers: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                          }),
                        ),
                        method: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The HTTP request method e.g. GET',
                          }),
                        ),
                        queryParameters: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                          }),
                        ),
                        url: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                          }),
                        ),
                        urlPath: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                          }),
                        ),
                        urlPathPattern: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                          }),
                        ),
                        urlPattern: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                          }),
                        ),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                            headers: { 'Content-Type': { equalTo: 'application/json' } },
                            method: 'POST',
                            url: '/some/thing',
                          },
                        ],
                      }),
                    ),
                    requiredScenarioState: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The required state of the scenario in order for this stub to be matched.',
                      }),
                    ),
                    response: Schema.optionalKey(
                      Schema.Struct({
                        additionalProxyRequestHeaders: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'Extra request headers to send when proxying to another host.',
                          }),
                        ),
                        base64Body: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                          }),
                        ),
                        body: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                          }),
                        ),
                        bodyFileName: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                          }),
                        ),
                        delayDistribution: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              median: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              sigma: Schema.optionalKey(Schema.Number),
                              type: Schema.optionalKey(Schema.Literal('lognormal')),
                            }).annotate({
                              description: 'Log normal randomly distributed response delay.',
                            }),
                            Schema.Struct({
                              lower: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              type: Schema.optionalKey(Schema.Literal('uniform')),
                              upper: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            }).annotate({
                              description: 'Uniformly distributed random response delay.',
                            }),
                          ]).annotate({
                            description:
                              'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                          }),
                        ),
                        fault: Schema.optionalKey(
                          Schema.Literals([
                            'CONNECTION_RESET_BY_PEER',
                            'EMPTY_RESPONSE',
                            'MALFORMED_RESPONSE_CHUNK',
                            'RANDOM_DATA_THEN_CLOSE',
                          ]).annotate({
                            description: 'The fault to apply (instead of a full, valid response).',
                          }),
                        ),
                        fixedDelayMilliseconds: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'Number of milliseconds to delay be before sending the response.',
                          }),
                        ),
                        fromConfiguredStub: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                          }),
                        ),
                        headers: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description: 'Map of response headers to send',
                          }),
                        ),
                        jsonBody: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                          }),
                        ),
                        proxyBaseUrl: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The base URL of the target to proxy matching requests to.',
                          }),
                        ),
                        status: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'The HTTP status code to be returned',
                          }),
                        ),
                        statusMessage: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The HTTP status message to be returned',
                          }),
                        ),
                        transformerParameters: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description: 'Parameters to apply to response transformers.',
                          }),
                        ),
                        transformers: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description: 'List of names of transformers to apply to this response.',
                          }),
                        ),
                      }),
                    ),
                    scenarioName: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The name of the scenario that this stub mapping is part of',
                      }),
                    ),
                    uuid: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Alias for the id' }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'id',
                        'metadata',
                        'name',
                        'newScenarioState',
                        'persistent',
                        'postServeActions',
                        'priority',
                        'request',
                        'requiredScenarioState',
                        'response',
                        'scenarioName',
                        'uuid',
                      ].includes(key),
                    ),
                  ),
                ),
              ),
            ),
            meta: Schema.optionalKey(
              Schema.Struct({
                total: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [4] }),
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['mappings', 'meta'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRequests: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminRequestsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          basicAuthCredentials: Schema.optionalKey(
            Schema.Struct({ password: Schema.String, username: Schema.String }).annotate({
              description: 'Pre-emptive basic auth credentials to match against',
            }),
          ),
          bodyPatterns: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          cookies: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          headers: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          method: Schema.optionalKey(
            Schema.String.annotate({ description: 'The HTTP request method e.g. GET' }),
          ),
          queryParameters: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
          urlPath: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
          urlPathPattern: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
          urlPattern: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
              headers: { 'Content-Type': { equalTo: 'application/json' } },
              method: 'POST',
              url: '/some/thing',
            },
          ],
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [4] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRequestsFind: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          basicAuthCredentials: Schema.optionalKey(
            Schema.Struct({ password: Schema.String, username: Schema.String }).annotate({
              description: 'Pre-emptive basic auth credentials to match against',
            }),
          ),
          bodyPatterns: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          cookies: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          headers: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          method: Schema.optionalKey(
            Schema.String.annotate({ description: 'The HTTP request method e.g. GET' }),
          ),
          queryParameters: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
          urlPath: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
          urlPathPattern: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
          urlPattern: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
              headers: { 'Content-Type': { equalTo: 'application/json' } },
              method: 'POST',
              url: '/some/thing',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRequestsRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          basicAuthCredentials: Schema.optionalKey(
            Schema.Struct({ password: Schema.String, username: Schema.String }).annotate({
              description: 'Pre-emptive basic auth credentials to match against',
            }),
          ),
          bodyPatterns: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          cookies: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          headers: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          method: Schema.optionalKey(
            Schema.String.annotate({ description: 'The HTTP request method e.g. GET' }),
          ),
          queryParameters: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
          urlPath: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
          urlPathPattern: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
          urlPattern: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
              headers: { 'Content-Type': { equalTo: 'application/json' } },
              method: 'POST',
              url: '/some/thing',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRequestsRemoveByMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            caseInsensitive: Schema.optionalKey(Schema.Boolean),
            equalTo: Schema.Boolean,
          }),
          Schema.Struct({ contains: Schema.String }),
          Schema.Struct({ matches: Schema.String }),
          Schema.Struct({ doesNotMatch: Schema.String }),
          Schema.Struct({ equalToJson: Schema.String }),
          Schema.Struct({
            ignoreArrayOrder: Schema.optionalKey(Schema.Boolean),
            ignoreExtraElements: Schema.optionalKey(Schema.Boolean),
            matchesJsonPath: Schema.String,
          }),
          Schema.Struct({ equalToXml: Schema.String }),
          Schema.Struct({
            matchesXpath: Schema.String,
            namespaces: Schema.optionalKey(Schema.Struct({})),
            valuePattern: Schema.optionalKey(Schema.Struct({})),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRequestsReset: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminRequestsUnmatched: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminRequestsUnmatchedNearMisses: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nearMisses: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                absoluteUrl: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The full URL to match against',
                    jsonSchemaExamples: ['http://localhost:56738/received-request/2'],
                  }),
                ),
                body: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Body string to match against',
                    jsonSchemaExamples: ['Hello world'],
                  }),
                ),
                cookies: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    jsonSchemaExamples: [{}],
                  }),
                ),
                headers: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    jsonSchemaExamples: [
                      {
                        Connection: 'keep-alive',
                        Host: 'localhost:56738',
                        'User-Agent': 'Apache-HttpClient/4.5.1 (Java/1.7.0_51)',
                      },
                    ],
                  }),
                ),
                method: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The HTTP request method',
                    jsonSchemaExamples: ['GET'],
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The path and query to match exactly against',
                    jsonSchemaExamples: ['/received-request/2'],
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
  getAdminRequestsRequestId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ requestId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRequestsRequestId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ requestId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminReset: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminScenarios: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scenarios: Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The scenario ID',
                  jsonSchemaExamples: ['c8d249ec-d86d-48b1-88a8-a660e6848042'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The scenario name',
                  jsonSchemaExamples: ['my_scenario'],
                }),
              ),
              possibleStates: Schema.Array(
                Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Started'))).annotate({
                  description: 'All the states this scenario can be in',
                }),
              ).annotate({ jsonSchemaExamples: [['Started', 'state_1', 'state_2']] }),
              state: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('Started')),
              ).annotate({
                description: 'The current state of this scenario',
                jsonSchemaExamples: ['state_2'],
              }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminScenariosReset: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            median: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            sigma: Schema.optionalKey(Schema.Number),
            type: Schema.optionalKey(Schema.Literal('lognormal')),
          }).annotate({ description: 'Log normal randomly distributed response delay.' }),
          Schema.Struct({
            lower: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            type: Schema.optionalKey(Schema.Literal('uniform')),
            upper: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }).annotate({ description: 'Uniformly distributed random response delay.' }),
        ]).check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Struct({ fixedDelay: Schema.optionalKey(Schema.Number) }).annotate({
                jsonSchemaExamples: [{ fixedDelay: 500 }],
              }),
            )(input),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminShutdown: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
