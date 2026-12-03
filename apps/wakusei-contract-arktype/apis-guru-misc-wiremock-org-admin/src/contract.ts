import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getAdminMappings: oc
    .route({
      method: 'GET',
      path: '/__admin/mappings',
      tags: ['Stub Mappings'],
      summary: 'Get all stub mappings',
      successDescription: 'All stub mappings',
    })
    .input(
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'mappings?': type(
          type({
            'id?': type('string').describe("This stub mapping's unique identifier"),
            'metadata?': type({}).describe(
              'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
            ),
            'name?': type('string').describe("The stub mapping's name"),
            'newScenarioState?': type('string').describe(
              'The new state for the scenario to be updated to after this stub is served.',
            ),
            'persistent?': type('boolean').describe(
              'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
            ),
            'postServeActions?': type({}).describe(
              'A map of the names of post serve action extensions to trigger and their parameters.',
            ),
            'priority?': type('number.integer >= 1').describe(
              "This stub mapping's priority relative to others. 1 is highest.",
            ),
            'request?': type({
              'basicAuthCredentials?': type({ password: 'string', username: 'string' }).describe(
                'Pre-emptive basic auth credentials to match against',
              ),
              'bodyPatterns?': type(type({}))
                .array()
                .describe(
                  'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                ),
              'cookies?': type({}).describe(
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              'headers?': type({}).describe(
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              'method?': type('string').describe('The HTTP request method e.g. GET'),
              'queryParameters?': type({}).describe(
                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              'url?': type('string').describe(
                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
              'urlPath?': type('string').describe(
                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
              'urlPathPattern?': type('string').describe(
                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
              'urlPattern?': type('string').describe(
                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            }),
            'requiredScenarioState?': type('string').describe(
              'The required state of the scenario in order for this stub to be matched.',
            ),
            'response?': type({
              'additionalProxyRequestHeaders?': type({}).describe(
                'Extra request headers to send when proxying to another host.',
              ),
              'base64Body?': type('string').describe(
                'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
              ),
              'body?': type('string').describe(
                'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
              ),
              'bodyFileName?': type('string').describe(
                'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
              ),
              'delayDistribution?': type(
                type({
                  'median?': 'number.integer',
                  'sigma?': 'number',
                  'type?': "'lognormal'",
                }).describe('Log normal randomly distributed response delay.'),
              )
                .or(
                  type({
                    'lower?': 'number.integer',
                    'type?': "'uniform'",
                    'upper?': 'number.integer',
                  }).describe('Uniformly distributed random response delay.'),
                )
                .describe(
                  'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                ),
              'fault?': type(
                "'CONNECTION_RESET_BY_PEER' | 'EMPTY_RESPONSE' | 'MALFORMED_RESPONSE_CHUNK' | 'RANDOM_DATA_THEN_CLOSE'",
              ).describe('The fault to apply (instead of a full, valid response).'),
              'fixedDelayMilliseconds?': type('number.integer').describe(
                'Number of milliseconds to delay be before sending the response.',
              ),
              'fromConfiguredStub?': type('boolean').describe(
                'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
              ),
              'headers?': type({}).describe('Map of response headers to send'),
              'jsonBody?': type({}).describe(
                'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
              ),
              'proxyBaseUrl?': type('string').describe(
                'The base URL of the target to proxy matching requests to.',
              ),
              'status?': type('number.integer').describe('The HTTP status code to be returned'),
              'statusMessage?': type('string').describe('The HTTP status message to be returned'),
              'transformerParameters?': type({}).describe(
                'Parameters to apply to response transformers.',
              ),
              'transformers?': type('string[]').describe(
                'List of names of transformers to apply to this response.',
              ),
            }),
            'scenarioName?': type('string').describe(
              'The name of the scenario that this stub mapping is part of',
            ),
            'uuid?': type('string').describe('Alias for the id'),
            '+': 'reject',
          }),
        ).array(),
        'meta?': type({ total: 'number.integer' }),
        '+': 'reject',
      }),
    ),
  postAdminMappings: oc
    .route({
      method: 'POST',
      path: '/__admin/mappings',
      tags: ['Stub Mappings'],
      summary: 'Create a new stub mapping',
      successStatus: 201,
      successDescription: 'The stub mapping',
    })
    .input(
      type({
        'id?': type('string').describe("This stub mapping's unique identifier"),
        'metadata?': type({}).describe(
          'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
        ),
        'name?': type('string').describe("The stub mapping's name"),
        'newScenarioState?': type('string').describe(
          'The new state for the scenario to be updated to after this stub is served.',
        ),
        'persistent?': type('boolean').describe(
          'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
        ),
        'postServeActions?': type({}).describe(
          'A map of the names of post serve action extensions to trigger and their parameters.',
        ),
        'priority?': type('number.integer >= 1').describe(
          "This stub mapping's priority relative to others. 1 is highest.",
        ),
        'request?': type({
          'basicAuthCredentials?': type({ password: 'string', username: 'string' }).describe(
            'Pre-emptive basic auth credentials to match against',
          ),
          'bodyPatterns?': type(type({}))
            .array()
            .describe(
              'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            ),
          'cookies?': type({}).describe(
            'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
          'headers?': type({}).describe(
            'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
          'method?': type('string').describe('The HTTP request method e.g. GET'),
          'queryParameters?': type({}).describe(
            'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
          'url?': type('string').describe(
            'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
          'urlPath?': type('string').describe(
            'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
          'urlPathPattern?': type('string').describe(
            'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
          'urlPattern?': type('string').describe(
            'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
        }),
        'requiredScenarioState?': type('string').describe(
          'The required state of the scenario in order for this stub to be matched.',
        ),
        'response?': type({
          'additionalProxyRequestHeaders?': type({}).describe(
            'Extra request headers to send when proxying to another host.',
          ),
          'base64Body?': type('string').describe(
            'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'body?': type('string').describe(
            'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'bodyFileName?': type('string').describe(
            'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'delayDistribution?': type(
            type({
              'median?': 'number.integer',
              'sigma?': 'number',
              'type?': "'lognormal'",
            }).describe('Log normal randomly distributed response delay.'),
          )
            .or(
              type({
                'lower?': 'number.integer',
                'type?': "'uniform'",
                'upper?': 'number.integer',
              }).describe('Uniformly distributed random response delay.'),
            )
            .describe(
              'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
            ),
          'fault?': type(
            "'CONNECTION_RESET_BY_PEER' | 'EMPTY_RESPONSE' | 'MALFORMED_RESPONSE_CHUNK' | 'RANDOM_DATA_THEN_CLOSE'",
          ).describe('The fault to apply (instead of a full, valid response).'),
          'fixedDelayMilliseconds?': type('number.integer').describe(
            'Number of milliseconds to delay be before sending the response.',
          ),
          'fromConfiguredStub?': type('boolean').describe(
            'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
          ),
          'headers?': type({}).describe('Map of response headers to send'),
          'jsonBody?': type({}).describe(
            'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'proxyBaseUrl?': type('string').describe(
            'The base URL of the target to proxy matching requests to.',
          ),
          'status?': type('number.integer').describe('The HTTP status code to be returned'),
          'statusMessage?': type('string').describe('The HTTP status message to be returned'),
          'transformerParameters?': type({}).describe(
            'Parameters to apply to response transformers.',
          ),
          'transformers?': type('string[]').describe(
            'List of names of transformers to apply to this response.',
          ),
        }),
        'scenarioName?': type('string').describe(
          'The name of the scenario that this stub mapping is part of',
        ),
        'uuid?': type('string').describe('Alias for the id'),
        '+': 'reject',
      }),
    )
    .output(
      type({
        'id?': type('string').describe("This stub mapping's unique identifier"),
        'metadata?': type({}).describe(
          'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
        ),
        'name?': type('string').describe("The stub mapping's name"),
        'newScenarioState?': type('string').describe(
          'The new state for the scenario to be updated to after this stub is served.',
        ),
        'persistent?': type('boolean').describe(
          'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
        ),
        'postServeActions?': type({}).describe(
          'A map of the names of post serve action extensions to trigger and their parameters.',
        ),
        'priority?': type('number.integer >= 1').describe(
          "This stub mapping's priority relative to others. 1 is highest.",
        ),
        'request?': type({
          'basicAuthCredentials?': type({ password: 'string', username: 'string' }).describe(
            'Pre-emptive basic auth credentials to match against',
          ),
          'bodyPatterns?': type(type({}))
            .array()
            .describe(
              'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            ),
          'cookies?': type({}).describe(
            'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
          'headers?': type({}).describe(
            'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
          'method?': type('string').describe('The HTTP request method e.g. GET'),
          'queryParameters?': type({}).describe(
            'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
          'url?': type('string').describe(
            'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
          'urlPath?': type('string').describe(
            'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
          'urlPathPattern?': type('string').describe(
            'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
          'urlPattern?': type('string').describe(
            'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
        }),
        'requiredScenarioState?': type('string').describe(
          'The required state of the scenario in order for this stub to be matched.',
        ),
        'response?': type({
          'additionalProxyRequestHeaders?': type({}).describe(
            'Extra request headers to send when proxying to another host.',
          ),
          'base64Body?': type('string').describe(
            'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'body?': type('string').describe(
            'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'bodyFileName?': type('string').describe(
            'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'delayDistribution?': type(
            type({
              'median?': 'number.integer',
              'sigma?': 'number',
              'type?': "'lognormal'",
            }).describe('Log normal randomly distributed response delay.'),
          )
            .or(
              type({
                'lower?': 'number.integer',
                'type?': "'uniform'",
                'upper?': 'number.integer',
              }).describe('Uniformly distributed random response delay.'),
            )
            .describe(
              'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
            ),
          'fault?': type(
            "'CONNECTION_RESET_BY_PEER' | 'EMPTY_RESPONSE' | 'MALFORMED_RESPONSE_CHUNK' | 'RANDOM_DATA_THEN_CLOSE'",
          ).describe('The fault to apply (instead of a full, valid response).'),
          'fixedDelayMilliseconds?': type('number.integer').describe(
            'Number of milliseconds to delay be before sending the response.',
          ),
          'fromConfiguredStub?': type('boolean').describe(
            'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
          ),
          'headers?': type({}).describe('Map of response headers to send'),
          'jsonBody?': type({}).describe(
            'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'proxyBaseUrl?': type('string').describe(
            'The base URL of the target to proxy matching requests to.',
          ),
          'status?': type('number.integer').describe('The HTTP status code to be returned'),
          'statusMessage?': type('string').describe('The HTTP status message to be returned'),
          'transformerParameters?': type({}).describe(
            'Parameters to apply to response transformers.',
          ),
          'transformers?': type('string[]').describe(
            'List of names of transformers to apply to this response.',
          ),
        }),
        'scenarioName?': type('string').describe(
          'The name of the scenario that this stub mapping is part of',
        ),
        'uuid?': type('string').describe('Alias for the id'),
        '+': 'reject',
      }),
    ),
  deleteAdminMappings: oc.route({
    method: 'DELETE',
    path: '/__admin/mappings',
    tags: ['Stub Mappings'],
    summary: 'Delete all stub mappings',
    successDescription: 'Successfully deleted',
  }),
  postAdminMappingsFindByMetadata: oc
    .route({
      method: 'POST',
      path: '/__admin/mappings/find-by-metadata',
      tags: ['Stub Mappings'],
      description: 'Find stubs by matching on their metadata',
      successDescription: 'Matched stub mappings',
    })
    .input(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(type({ 'caseInsensitive?': 'boolean', equalTo: 'boolean' })).or(
                    type({ contains: 'string' }),
                  ),
                ).or(type({ matches: 'string' })),
              ).or(type({ doesNotMatch: 'string' })),
            ).or(type({ equalToJson: 'string' })),
          ).or(
            type({
              'ignoreArrayOrder?': 'boolean',
              'ignoreExtraElements?': 'boolean',
              matchesJsonPath: 'string',
            }),
          ),
        ).or(type({ equalToXml: 'string' })),
      ).or(type({ matchesXpath: 'string', 'namespaces?': type({}), 'valuePattern?': type({}) })),
    )
    .output(
      type({
        'mappings?': type(
          type({
            'id?': type('string').describe("This stub mapping's unique identifier"),
            'metadata?': type({}).describe(
              'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
            ),
            'name?': type('string').describe("The stub mapping's name"),
            'newScenarioState?': type('string').describe(
              'The new state for the scenario to be updated to after this stub is served.',
            ),
            'persistent?': type('boolean').describe(
              'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
            ),
            'postServeActions?': type({}).describe(
              'A map of the names of post serve action extensions to trigger and their parameters.',
            ),
            'priority?': type('number.integer >= 1').describe(
              "This stub mapping's priority relative to others. 1 is highest.",
            ),
            'request?': type({
              'basicAuthCredentials?': type({ password: 'string', username: 'string' }).describe(
                'Pre-emptive basic auth credentials to match against',
              ),
              'bodyPatterns?': type(type({}))
                .array()
                .describe(
                  'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                ),
              'cookies?': type({}).describe(
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              'headers?': type({}).describe(
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              'method?': type('string').describe('The HTTP request method e.g. GET'),
              'queryParameters?': type({}).describe(
                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              'url?': type('string').describe(
                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
              'urlPath?': type('string').describe(
                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
              'urlPathPattern?': type('string').describe(
                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
              'urlPattern?': type('string').describe(
                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            }),
            'requiredScenarioState?': type('string').describe(
              'The required state of the scenario in order for this stub to be matched.',
            ),
            'response?': type({
              'additionalProxyRequestHeaders?': type({}).describe(
                'Extra request headers to send when proxying to another host.',
              ),
              'base64Body?': type('string').describe(
                'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
              ),
              'body?': type('string').describe(
                'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
              ),
              'bodyFileName?': type('string').describe(
                'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
              ),
              'delayDistribution?': type(
                type({
                  'median?': 'number.integer',
                  'sigma?': 'number',
                  'type?': "'lognormal'",
                }).describe('Log normal randomly distributed response delay.'),
              )
                .or(
                  type({
                    'lower?': 'number.integer',
                    'type?': "'uniform'",
                    'upper?': 'number.integer',
                  }).describe('Uniformly distributed random response delay.'),
                )
                .describe(
                  'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                ),
              'fault?': type(
                "'CONNECTION_RESET_BY_PEER' | 'EMPTY_RESPONSE' | 'MALFORMED_RESPONSE_CHUNK' | 'RANDOM_DATA_THEN_CLOSE'",
              ).describe('The fault to apply (instead of a full, valid response).'),
              'fixedDelayMilliseconds?': type('number.integer').describe(
                'Number of milliseconds to delay be before sending the response.',
              ),
              'fromConfiguredStub?': type('boolean').describe(
                'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
              ),
              'headers?': type({}).describe('Map of response headers to send'),
              'jsonBody?': type({}).describe(
                'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
              ),
              'proxyBaseUrl?': type('string').describe(
                'The base URL of the target to proxy matching requests to.',
              ),
              'status?': type('number.integer').describe('The HTTP status code to be returned'),
              'statusMessage?': type('string').describe('The HTTP status message to be returned'),
              'transformerParameters?': type({}).describe(
                'Parameters to apply to response transformers.',
              ),
              'transformers?': type('string[]').describe(
                'List of names of transformers to apply to this response.',
              ),
            }),
            'scenarioName?': type('string').describe(
              'The name of the scenario that this stub mapping is part of',
            ),
            'uuid?': type('string').describe('Alias for the id'),
            '+': 'reject',
          }),
        ).array(),
        'meta?': type({ total: 'number.integer' }),
        '+': 'reject',
      }),
    ),
  postAdminMappingsImport: oc.route({
    method: 'POST',
    path: '/__admin/mappings/import',
    tags: ['Stub Mappings'],
    summary: 'Import stub mappings',
    description: 'Import given stub mappings to the backing store',
    successDescription: 'Successfully imported',
  }),
  postAdminMappingsRemoveByMetadata: oc
    .route({
      method: 'POST',
      path: '/__admin/mappings/remove-by-metadata',
      tags: ['Stub Mappings'],
      summary: 'Delete stub mappings matching metadata',
      successDescription: 'The stub mappings were successfully removed',
    })
    .input(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(type({ 'caseInsensitive?': 'boolean', equalTo: 'boolean' })).or(
                    type({ contains: 'string' }),
                  ),
                ).or(type({ matches: 'string' })),
              ).or(type({ doesNotMatch: 'string' })),
            ).or(type({ equalToJson: 'string' })),
          ).or(
            type({
              'ignoreArrayOrder?': 'boolean',
              'ignoreExtraElements?': 'boolean',
              matchesJsonPath: 'string',
            }),
          ),
        ).or(type({ equalToXml: 'string' })),
      ).or(type({ matchesXpath: 'string', 'namespaces?': type({}), 'valuePattern?': type({}) })),
    ),
  postAdminMappingsReset: oc.route({
    method: 'POST',
    path: '/__admin/mappings/reset',
    tags: ['Stub Mappings'],
    summary: 'Reset stub mappings',
    description: 'Restores stub mappings to the defaults defined back in the backing store',
    successDescription: 'Successfully reset',
  }),
  postAdminMappingsSave: oc.route({
    method: 'POST',
    path: '/__admin/mappings/save',
    tags: ['Stub Mappings'],
    summary: 'Persist stub mappings',
    description: 'Save all persistent stub mappings to the backing store',
    successDescription: 'Successfully saved',
  }),
  getAdminMappingsStubMappingId: oc
    .route({
      method: 'GET',
      path: '/__admin/mappings/{stubMappingId}',
      tags: ['Stub Mappings'],
      summary: 'Get stub mapping by ID',
      successDescription: 'The stub mapping',
    })
    .input(type({ stubMappingId: type('string') }))
    .output(
      type({
        'id?': type('string').describe("This stub mapping's unique identifier"),
        'metadata?': type({}).describe(
          'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
        ),
        'name?': type('string').describe("The stub mapping's name"),
        'newScenarioState?': type('string').describe(
          'The new state for the scenario to be updated to after this stub is served.',
        ),
        'persistent?': type('boolean').describe(
          'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
        ),
        'postServeActions?': type({}).describe(
          'A map of the names of post serve action extensions to trigger and their parameters.',
        ),
        'priority?': type('number.integer >= 1').describe(
          "This stub mapping's priority relative to others. 1 is highest.",
        ),
        'request?': type({
          'basicAuthCredentials?': type({ password: 'string', username: 'string' }).describe(
            'Pre-emptive basic auth credentials to match against',
          ),
          'bodyPatterns?': type(type({}))
            .array()
            .describe(
              'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            ),
          'cookies?': type({}).describe(
            'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
          'headers?': type({}).describe(
            'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
          'method?': type('string').describe('The HTTP request method e.g. GET'),
          'queryParameters?': type({}).describe(
            'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
          'url?': type('string').describe(
            'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
          'urlPath?': type('string').describe(
            'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
          'urlPathPattern?': type('string').describe(
            'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
          'urlPattern?': type('string').describe(
            'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
        }),
        'requiredScenarioState?': type('string').describe(
          'The required state of the scenario in order for this stub to be matched.',
        ),
        'response?': type({
          'additionalProxyRequestHeaders?': type({}).describe(
            'Extra request headers to send when proxying to another host.',
          ),
          'base64Body?': type('string').describe(
            'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'body?': type('string').describe(
            'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'bodyFileName?': type('string').describe(
            'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'delayDistribution?': type(
            type({
              'median?': 'number.integer',
              'sigma?': 'number',
              'type?': "'lognormal'",
            }).describe('Log normal randomly distributed response delay.'),
          )
            .or(
              type({
                'lower?': 'number.integer',
                'type?': "'uniform'",
                'upper?': 'number.integer',
              }).describe('Uniformly distributed random response delay.'),
            )
            .describe(
              'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
            ),
          'fault?': type(
            "'CONNECTION_RESET_BY_PEER' | 'EMPTY_RESPONSE' | 'MALFORMED_RESPONSE_CHUNK' | 'RANDOM_DATA_THEN_CLOSE'",
          ).describe('The fault to apply (instead of a full, valid response).'),
          'fixedDelayMilliseconds?': type('number.integer').describe(
            'Number of milliseconds to delay be before sending the response.',
          ),
          'fromConfiguredStub?': type('boolean').describe(
            'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
          ),
          'headers?': type({}).describe('Map of response headers to send'),
          'jsonBody?': type({}).describe(
            'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'proxyBaseUrl?': type('string').describe(
            'The base URL of the target to proxy matching requests to.',
          ),
          'status?': type('number.integer').describe('The HTTP status code to be returned'),
          'statusMessage?': type('string').describe('The HTTP status message to be returned'),
          'transformerParameters?': type({}).describe(
            'Parameters to apply to response transformers.',
          ),
          'transformers?': type('string[]').describe(
            'List of names of transformers to apply to this response.',
          ),
        }),
        'scenarioName?': type('string').describe(
          'The name of the scenario that this stub mapping is part of',
        ),
        'uuid?': type('string').describe('Alias for the id'),
        '+': 'reject',
      }),
    ),
  putAdminMappingsStubMappingId: oc
    .route({
      method: 'PUT',
      path: '/__admin/mappings/{stubMappingId}',
      tags: ['Stub Mappings'],
      summary: 'Update a stub mapping',
      successDescription: 'The stub mapping',
    })
    .input(
      type({
        stubMappingId: type('string'),
        'id?': type('string').describe("This stub mapping's unique identifier"),
        'metadata?': type({}).describe(
          'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
        ),
        'name?': type('string').describe("The stub mapping's name"),
        'newScenarioState?': type('string').describe(
          'The new state for the scenario to be updated to after this stub is served.',
        ),
        'persistent?': type('boolean').describe(
          'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
        ),
        'postServeActions?': type({}).describe(
          'A map of the names of post serve action extensions to trigger and their parameters.',
        ),
        'priority?': type('number.integer >= 1').describe(
          "This stub mapping's priority relative to others. 1 is highest.",
        ),
        'request?': type({
          'basicAuthCredentials?': type({ password: 'string', username: 'string' }).describe(
            'Pre-emptive basic auth credentials to match against',
          ),
          'bodyPatterns?': type(type({}))
            .array()
            .describe(
              'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            ),
          'cookies?': type({}).describe(
            'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
          'headers?': type({}).describe(
            'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
          'method?': type('string').describe('The HTTP request method e.g. GET'),
          'queryParameters?': type({}).describe(
            'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
          'url?': type('string').describe(
            'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
          'urlPath?': type('string').describe(
            'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
          'urlPathPattern?': type('string').describe(
            'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
          'urlPattern?': type('string').describe(
            'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
        }),
        'requiredScenarioState?': type('string').describe(
          'The required state of the scenario in order for this stub to be matched.',
        ),
        'response?': type({
          'additionalProxyRequestHeaders?': type({}).describe(
            'Extra request headers to send when proxying to another host.',
          ),
          'base64Body?': type('string').describe(
            'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'body?': type('string').describe(
            'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'bodyFileName?': type('string').describe(
            'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'delayDistribution?': type(
            type({
              'median?': 'number.integer',
              'sigma?': 'number',
              'type?': "'lognormal'",
            }).describe('Log normal randomly distributed response delay.'),
          )
            .or(
              type({
                'lower?': 'number.integer',
                'type?': "'uniform'",
                'upper?': 'number.integer',
              }).describe('Uniformly distributed random response delay.'),
            )
            .describe(
              'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
            ),
          'fault?': type(
            "'CONNECTION_RESET_BY_PEER' | 'EMPTY_RESPONSE' | 'MALFORMED_RESPONSE_CHUNK' | 'RANDOM_DATA_THEN_CLOSE'",
          ).describe('The fault to apply (instead of a full, valid response).'),
          'fixedDelayMilliseconds?': type('number.integer').describe(
            'Number of milliseconds to delay be before sending the response.',
          ),
          'fromConfiguredStub?': type('boolean').describe(
            'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
          ),
          'headers?': type({}).describe('Map of response headers to send'),
          'jsonBody?': type({}).describe(
            'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'proxyBaseUrl?': type('string').describe(
            'The base URL of the target to proxy matching requests to.',
          ),
          'status?': type('number.integer').describe('The HTTP status code to be returned'),
          'statusMessage?': type('string').describe('The HTTP status message to be returned'),
          'transformerParameters?': type({}).describe(
            'Parameters to apply to response transformers.',
          ),
          'transformers?': type('string[]').describe(
            'List of names of transformers to apply to this response.',
          ),
        }),
        'scenarioName?': type('string').describe(
          'The name of the scenario that this stub mapping is part of',
        ),
        'uuid?': type('string').describe('Alias for the id'),
      }),
    )
    .output(
      type({
        'id?': type('string').describe("This stub mapping's unique identifier"),
        'metadata?': type({}).describe(
          'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
        ),
        'name?': type('string').describe("The stub mapping's name"),
        'newScenarioState?': type('string').describe(
          'The new state for the scenario to be updated to after this stub is served.',
        ),
        'persistent?': type('boolean').describe(
          'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
        ),
        'postServeActions?': type({}).describe(
          'A map of the names of post serve action extensions to trigger and their parameters.',
        ),
        'priority?': type('number.integer >= 1').describe(
          "This stub mapping's priority relative to others. 1 is highest.",
        ),
        'request?': type({
          'basicAuthCredentials?': type({ password: 'string', username: 'string' }).describe(
            'Pre-emptive basic auth credentials to match against',
          ),
          'bodyPatterns?': type(type({}))
            .array()
            .describe(
              'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            ),
          'cookies?': type({}).describe(
            'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
          'headers?': type({}).describe(
            'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
          'method?': type('string').describe('The HTTP request method e.g. GET'),
          'queryParameters?': type({}).describe(
            'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
          'url?': type('string').describe(
            'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
          'urlPath?': type('string').describe(
            'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
          'urlPathPattern?': type('string').describe(
            'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
          'urlPattern?': type('string').describe(
            'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
        }),
        'requiredScenarioState?': type('string').describe(
          'The required state of the scenario in order for this stub to be matched.',
        ),
        'response?': type({
          'additionalProxyRequestHeaders?': type({}).describe(
            'Extra request headers to send when proxying to another host.',
          ),
          'base64Body?': type('string').describe(
            'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'body?': type('string').describe(
            'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'bodyFileName?': type('string').describe(
            'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'delayDistribution?': type(
            type({
              'median?': 'number.integer',
              'sigma?': 'number',
              'type?': "'lognormal'",
            }).describe('Log normal randomly distributed response delay.'),
          )
            .or(
              type({
                'lower?': 'number.integer',
                'type?': "'uniform'",
                'upper?': 'number.integer',
              }).describe('Uniformly distributed random response delay.'),
            )
            .describe(
              'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
            ),
          'fault?': type(
            "'CONNECTION_RESET_BY_PEER' | 'EMPTY_RESPONSE' | 'MALFORMED_RESPONSE_CHUNK' | 'RANDOM_DATA_THEN_CLOSE'",
          ).describe('The fault to apply (instead of a full, valid response).'),
          'fixedDelayMilliseconds?': type('number.integer').describe(
            'Number of milliseconds to delay be before sending the response.',
          ),
          'fromConfiguredStub?': type('boolean').describe(
            'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
          ),
          'headers?': type({}).describe('Map of response headers to send'),
          'jsonBody?': type({}).describe(
            'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'proxyBaseUrl?': type('string').describe(
            'The base URL of the target to proxy matching requests to.',
          ),
          'status?': type('number.integer').describe('The HTTP status code to be returned'),
          'statusMessage?': type('string').describe('The HTTP status message to be returned'),
          'transformerParameters?': type({}).describe(
            'Parameters to apply to response transformers.',
          ),
          'transformers?': type('string[]').describe(
            'List of names of transformers to apply to this response.',
          ),
        }),
        'scenarioName?': type('string').describe(
          'The name of the scenario that this stub mapping is part of',
        ),
        'uuid?': type('string').describe('Alias for the id'),
        '+': 'reject',
      }),
    ),
  deleteAdminMappingsStubMappingId: oc
    .route({
      method: 'DELETE',
      path: '/__admin/mappings/{stubMappingId}',
      tags: ['Stub Mappings'],
      summary: 'Delete a stub mapping',
    })
    .input(type({ stubMappingId: type('string') })),
  postAdminNearMissesRequest: oc
    .route({
      method: 'POST',
      path: '/__admin/near-misses/request',
      tags: ['Near Misses'],
      summary: 'Find near misses matching specific request',
      description: 'Find at most 3 near misses for closest stub mappings to the specified request',
      successDescription: 'Near misses matching criteria',
    })
    .input(
      type({
        'absoluteUrl?': type('string').describe('The full URL to match against'),
        'body?': type('string').describe('Body string to match against'),
        'cookies?': type({}).describe(
          'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'headers?': type({}).describe(
          'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'method?': type('string').describe('The HTTP request method'),
        'url?': type('string').describe('The path and query to match exactly against'),
      }),
    )
    .output(
      type({
        'nearMisses?': type(
          type({
            'absoluteUrl?': type('string').describe('The full URL to match against'),
            'body?': type('string').describe('Body string to match against'),
            'cookies?': type({}).describe(
              'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            ),
            'headers?': type({}).describe(
              'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            ),
            'method?': type('string').describe('The HTTP request method'),
            'url?': type('string').describe('The path and query to match exactly against'),
          }),
        ).array(),
      }),
    ),
  postAdminNearMissesRequestPattern: oc
    .route({
      method: 'POST',
      path: '/__admin/near-misses/request-pattern',
      tags: ['Near Misses'],
      summary: 'Find near misses matching request pattern',
      description:
        'Find at most 3 near misses for closest logged requests to the specified request pattern',
      successDescription: 'Near misses matching criteria',
    })
    .input(
      type({
        'basicAuthCredentials?': type({ password: 'string', username: 'string' }).describe(
          'Pre-emptive basic auth credentials to match against',
        ),
        'bodyPatterns?': type(type({}))
          .array()
          .describe(
            'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
        'cookies?': type({}).describe(
          'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'headers?': type({}).describe(
          'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'method?': type('string').describe('The HTTP request method e.g. GET'),
        'queryParameters?': type({}).describe(
          'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'url?': type('string').describe(
          'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
        'urlPath?': type('string').describe(
          'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
        'urlPathPattern?': type('string').describe(
          'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
        'urlPattern?': type('string').describe(
          'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
      }),
    )
    .output(
      type({
        'nearMisses?': type(
          type({
            'absoluteUrl?': type('string').describe('The full URL to match against'),
            'body?': type('string').describe('Body string to match against'),
            'cookies?': type({}).describe(
              'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            ),
            'headers?': type({}).describe(
              'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            ),
            'method?': type('string').describe('The HTTP request method'),
            'url?': type('string').describe('The path and query to match exactly against'),
          }),
        ).array(),
      }),
    ),
  postAdminRecordingsSnapshot: oc
    .route({
      method: 'POST',
      path: '/__admin/recordings/snapshot',
      tags: ['Recordings'],
      summary: 'Take a snapshot recording',
      successDescription: 'Successfully took a snapshot recording',
    })
    .input(
      type(
        type({
          'captureHeaders?': type({
            '[string]': type({ 'caseInsensitive?': 'boolean', '+': 'reject' }),
          }).describe(
            'Headers from the request to include in the generated stub mappings, mapped to parameter objects. The only parameter available is "caseInsensitive", which defaults to false',
          ),
          'extractBodyCriteria?': type({
            'binarySizeThreshold?': type('string').describe(
              'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
            ),
            'textSizeThreshold?': type('string').describe(
              'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
            ),
          }).describe(
            'Criteria for extracting response bodies to a separate file instead of including it in the stub mapping',
          ),
          'persist?': type('boolean').describe(
            'Whether to save stub mappings to the file system or just return them',
          ),
          'repeatsAsScenarios?': type('boolean').describe(
            'When true, duplicate requests will be added to a Scenario. When false, duplicates are discarded',
          ),
          'requestBodyPattern?': type(
            type(
              type(
                type({
                  'caseInsensitive?': type('boolean').describe(
                    'If equalTo is used, match body use case-insensitive string comparison',
                  ),
                  'ignoreArrayOrder?': type('boolean').describe(
                    'If equalToJson is used, ignore order of array elements',
                  ),
                  'ignoreExtraElements?': type('boolean').describe(
                    'If equalToJson is used, matcher ignores extra elements in objects',
                  ),
                  'matcher?': "'auto'",
                }).describe('Automatically determine matcher based on content type (the default)'),
              ).or(
                type({
                  'caseInsensitive?': type('boolean').describe(
                    'Match body using case-insensitive string comparison',
                  ),
                  'matcher?': "'equalTo'",
                }).describe('Always match request bodies using equalTo'),
              ),
            ).or(
              type({
                'ignoreArrayOrder?': type('boolean').describe('Ignore order of array elements'),
                'ignoreExtraElements?': type('boolean').describe(
                  'Ignore extra elements in objects',
                ),
                'matcher?': "'equalToJson'",
              }).describe('Always match request bodies using equalToJson'),
            ),
          )
            .or(
              type({ 'matcher?': "'equalToXml'" }).describe(
                'Always match request bodies using equalToXml',
              ),
            )
            .describe('Control the request body matcher used in generated stub mappings'),
          'transformerParameters?': type({}).describe(
            'List of names of stub mappings transformers to apply to generated stubs',
          ),
          'transformers?': type('string[]').describe(
            'Parameters to pass to stub mapping transformers',
          ),
        }),
      ).and(
        type({
          'filters?': type(
            type({ 'ids?': 'string[]' }).describe(
              'Filter requests for which to create stub mapping',
            ),
          ).and(
            type({
              'basicAuthCredentials?': type({ password: 'string', username: 'string' }).describe(
                'Pre-emptive basic auth credentials to match against',
              ),
              'bodyPatterns?': type(type({}))
                .array()
                .describe(
                  'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                ),
              'cookies?': type({}).describe(
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              'headers?': type({}).describe(
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              'method?': type('string').describe('The HTTP request method e.g. GET'),
              'queryParameters?': type({}).describe(
                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              'url?': type('string').describe(
                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
              'urlPath?': type('string').describe(
                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
              'urlPathPattern?': type('string').describe(
                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
              'urlPattern?': type('string').describe(
                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      type({
        'mappings?': type(
          type({
            'id?': type('string').describe("This stub mapping's unique identifier"),
            'metadata?': type({}).describe(
              'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
            ),
            'name?': type('string').describe("The stub mapping's name"),
            'newScenarioState?': type('string').describe(
              'The new state for the scenario to be updated to after this stub is served.',
            ),
            'persistent?': type('boolean').describe(
              'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
            ),
            'postServeActions?': type({}).describe(
              'A map of the names of post serve action extensions to trigger and their parameters.',
            ),
            'priority?': type('number.integer >= 1').describe(
              "This stub mapping's priority relative to others. 1 is highest.",
            ),
            'request?': type({
              'basicAuthCredentials?': type({ password: 'string', username: 'string' }).describe(
                'Pre-emptive basic auth credentials to match against',
              ),
              'bodyPatterns?': type(type({}))
                .array()
                .describe(
                  'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                ),
              'cookies?': type({}).describe(
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              'headers?': type({}).describe(
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              'method?': type('string').describe('The HTTP request method e.g. GET'),
              'queryParameters?': type({}).describe(
                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              'url?': type('string').describe(
                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
              'urlPath?': type('string').describe(
                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
              'urlPathPattern?': type('string').describe(
                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
              'urlPattern?': type('string').describe(
                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            }),
            'requiredScenarioState?': type('string').describe(
              'The required state of the scenario in order for this stub to be matched.',
            ),
            'response?': type({
              'additionalProxyRequestHeaders?': type({}).describe(
                'Extra request headers to send when proxying to another host.',
              ),
              'base64Body?': type('string').describe(
                'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
              ),
              'body?': type('string').describe(
                'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
              ),
              'bodyFileName?': type('string').describe(
                'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
              ),
              'delayDistribution?': type(
                type({
                  'median?': 'number.integer',
                  'sigma?': 'number',
                  'type?': "'lognormal'",
                }).describe('Log normal randomly distributed response delay.'),
              )
                .or(
                  type({
                    'lower?': 'number.integer',
                    'type?': "'uniform'",
                    'upper?': 'number.integer',
                  }).describe('Uniformly distributed random response delay.'),
                )
                .describe(
                  'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                ),
              'fault?': type(
                "'CONNECTION_RESET_BY_PEER' | 'EMPTY_RESPONSE' | 'MALFORMED_RESPONSE_CHUNK' | 'RANDOM_DATA_THEN_CLOSE'",
              ).describe('The fault to apply (instead of a full, valid response).'),
              'fixedDelayMilliseconds?': type('number.integer').describe(
                'Number of milliseconds to delay be before sending the response.',
              ),
              'fromConfiguredStub?': type('boolean').describe(
                'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
              ),
              'headers?': type({}).describe('Map of response headers to send'),
              'jsonBody?': type({}).describe(
                'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
              ),
              'proxyBaseUrl?': type('string').describe(
                'The base URL of the target to proxy matching requests to.',
              ),
              'status?': type('number.integer').describe('The HTTP status code to be returned'),
              'statusMessage?': type('string').describe('The HTTP status message to be returned'),
              'transformerParameters?': type({}).describe(
                'Parameters to apply to response transformers.',
              ),
              'transformers?': type('string[]').describe(
                'List of names of transformers to apply to this response.',
              ),
            }),
            'scenarioName?': type('string').describe(
              'The name of the scenario that this stub mapping is part of',
            ),
            'uuid?': type('string').describe('Alias for the id'),
            '+': 'reject',
          }),
        ).array(),
        'meta?': type({ total: 'number.integer' }),
        '+': 'reject',
      }),
    ),
  postAdminRecordingsStart: oc
    .route({
      method: 'POST',
      path: '/__admin/recordings/start',
      tags: ['Recordings'],
      summary: 'Start recording',
      description: 'Begin recording stub mappings',
      successDescription: 'Successfully started recording',
    })
    .input(
      type(
        type({
          'captureHeaders?': type({
            '[string]': type({ 'caseInsensitive?': 'boolean', '+': 'reject' }),
          }).describe(
            'Headers from the request to include in the generated stub mappings, mapped to parameter objects. The only parameter available is "caseInsensitive", which defaults to false',
          ),
          'extractBodyCriteria?': type({
            'binarySizeThreshold?': type('string').describe(
              'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
            ),
            'textSizeThreshold?': type('string').describe(
              'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
            ),
          }).describe(
            'Criteria for extracting response bodies to a separate file instead of including it in the stub mapping',
          ),
          'persist?': type('boolean').describe(
            'Whether to save stub mappings to the file system or just return them',
          ),
          'repeatsAsScenarios?': type('boolean').describe(
            'When true, duplicate requests will be added to a Scenario. When false, duplicates are discarded',
          ),
          'requestBodyPattern?': type(
            type(
              type(
                type({
                  'caseInsensitive?': type('boolean').describe(
                    'If equalTo is used, match body use case-insensitive string comparison',
                  ),
                  'ignoreArrayOrder?': type('boolean').describe(
                    'If equalToJson is used, ignore order of array elements',
                  ),
                  'ignoreExtraElements?': type('boolean').describe(
                    'If equalToJson is used, matcher ignores extra elements in objects',
                  ),
                  'matcher?': "'auto'",
                }).describe('Automatically determine matcher based on content type (the default)'),
              ).or(
                type({
                  'caseInsensitive?': type('boolean').describe(
                    'Match body using case-insensitive string comparison',
                  ),
                  'matcher?': "'equalTo'",
                }).describe('Always match request bodies using equalTo'),
              ),
            ).or(
              type({
                'ignoreArrayOrder?': type('boolean').describe('Ignore order of array elements'),
                'ignoreExtraElements?': type('boolean').describe(
                  'Ignore extra elements in objects',
                ),
                'matcher?': "'equalToJson'",
              }).describe('Always match request bodies using equalToJson'),
            ),
          )
            .or(
              type({ 'matcher?': "'equalToXml'" }).describe(
                'Always match request bodies using equalToXml',
              ),
            )
            .describe('Control the request body matcher used in generated stub mappings'),
          'transformerParameters?': type({}).describe(
            'List of names of stub mappings transformers to apply to generated stubs',
          ),
          'transformers?': type('string[]').describe(
            'Parameters to pass to stub mapping transformers',
          ),
        }),
      ).and(
        type({
          'filters?': type(
            type({
              'basicAuthCredentials?': type({ password: 'string', username: 'string' }).describe(
                'Pre-emptive basic auth credentials to match against',
              ),
              'bodyPatterns?': type(type({}))
                .array()
                .describe(
                  'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                ),
              'cookies?': type({}).describe(
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              'headers?': type({}).describe(
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              'method?': type('string').describe('The HTTP request method e.g. GET'),
              'queryParameters?': type({}).describe(
                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              'url?': type('string').describe(
                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
              'urlPath?': type('string').describe(
                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
              'urlPathPattern?': type('string').describe(
                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
              'urlPattern?': type('string').describe(
                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            }),
          ).and(type('unknown').describe('Filter requests for which to create stub mapping')),
          'targetBaseUrl?': type('string').describe(
            'Target URL when using the record and playback API',
          ),
        }),
      ),
    ),
  getAdminRecordingsStatus: oc
    .route({
      method: 'GET',
      path: '/__admin/recordings/status',
      tags: ['Recordings'],
      summary: 'Get recording status',
      successDescription: 'Successfully got the record status',
    })
    .output(type({ 'status?': "'NeverStarted' | 'Recording' | 'Stopped'" })),
  postAdminRecordingsStop: oc
    .route({
      method: 'POST',
      path: '/__admin/recordings/stop',
      tags: ['Recordings'],
      summary: 'Stop recording',
      description: 'End recording of stub mappings',
      successDescription: 'Successfully stopped recording',
    })
    .output(
      type({
        'mappings?': type(
          type({
            'id?': type('string').describe("This stub mapping's unique identifier"),
            'metadata?': type({}).describe(
              'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
            ),
            'name?': type('string').describe("The stub mapping's name"),
            'newScenarioState?': type('string').describe(
              'The new state for the scenario to be updated to after this stub is served.',
            ),
            'persistent?': type('boolean').describe(
              'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
            ),
            'postServeActions?': type({}).describe(
              'A map of the names of post serve action extensions to trigger and their parameters.',
            ),
            'priority?': type('number.integer >= 1').describe(
              "This stub mapping's priority relative to others. 1 is highest.",
            ),
            'request?': type({
              'basicAuthCredentials?': type({ password: 'string', username: 'string' }).describe(
                'Pre-emptive basic auth credentials to match against',
              ),
              'bodyPatterns?': type(type({}))
                .array()
                .describe(
                  'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                ),
              'cookies?': type({}).describe(
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              'headers?': type({}).describe(
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              'method?': type('string').describe('The HTTP request method e.g. GET'),
              'queryParameters?': type({}).describe(
                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              'url?': type('string').describe(
                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
              'urlPath?': type('string').describe(
                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
              'urlPathPattern?': type('string').describe(
                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
              'urlPattern?': type('string').describe(
                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            }),
            'requiredScenarioState?': type('string').describe(
              'The required state of the scenario in order for this stub to be matched.',
            ),
            'response?': type({
              'additionalProxyRequestHeaders?': type({}).describe(
                'Extra request headers to send when proxying to another host.',
              ),
              'base64Body?': type('string').describe(
                'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
              ),
              'body?': type('string').describe(
                'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
              ),
              'bodyFileName?': type('string').describe(
                'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
              ),
              'delayDistribution?': type(
                type({
                  'median?': 'number.integer',
                  'sigma?': 'number',
                  'type?': "'lognormal'",
                }).describe('Log normal randomly distributed response delay.'),
              )
                .or(
                  type({
                    'lower?': 'number.integer',
                    'type?': "'uniform'",
                    'upper?': 'number.integer',
                  }).describe('Uniformly distributed random response delay.'),
                )
                .describe(
                  'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                ),
              'fault?': type(
                "'CONNECTION_RESET_BY_PEER' | 'EMPTY_RESPONSE' | 'MALFORMED_RESPONSE_CHUNK' | 'RANDOM_DATA_THEN_CLOSE'",
              ).describe('The fault to apply (instead of a full, valid response).'),
              'fixedDelayMilliseconds?': type('number.integer').describe(
                'Number of milliseconds to delay be before sending the response.',
              ),
              'fromConfiguredStub?': type('boolean').describe(
                'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
              ),
              'headers?': type({}).describe('Map of response headers to send'),
              'jsonBody?': type({}).describe(
                'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
              ),
              'proxyBaseUrl?': type('string').describe(
                'The base URL of the target to proxy matching requests to.',
              ),
              'status?': type('number.integer').describe('The HTTP status code to be returned'),
              'statusMessage?': type('string').describe('The HTTP status message to be returned'),
              'transformerParameters?': type({}).describe(
                'Parameters to apply to response transformers.',
              ),
              'transformers?': type('string[]').describe(
                'List of names of transformers to apply to this response.',
              ),
            }),
            'scenarioName?': type('string').describe(
              'The name of the scenario that this stub mapping is part of',
            ),
            'uuid?': type('string').describe('Alias for the id'),
            '+': 'reject',
          }),
        ).array(),
        'meta?': type({ total: 'number.integer' }),
        '+': 'reject',
      }),
    ),
  getAdminRequests: oc
    .route({
      method: 'GET',
      path: '/__admin/requests',
      tags: ['Requests'],
      summary: 'Get all requests in journal',
      successDescription: 'List of received requests',
    })
    .input(type({ 'limit?': type('string'), 'since?': type('string') })),
  deleteAdminRequests: oc.route({
    method: 'DELETE',
    path: '/__admin/requests',
    tags: ['Requests'],
    summary: 'Delete all requests in journal',
    successDescription: 'Successfully deleted',
  }),
  postAdminRequestsCount: oc
    .route({
      method: 'POST',
      path: '/__admin/requests/count',
      tags: ['Requests'],
      summary: 'Count requests by criteria',
      description: 'Count requests logged in the journal matching the specified criteria',
      successDescription: 'Number of matching requests',
    })
    .input(
      type({
        'basicAuthCredentials?': type({ password: 'string', username: 'string' }).describe(
          'Pre-emptive basic auth credentials to match against',
        ),
        'bodyPatterns?': type(type({}))
          .array()
          .describe(
            'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
        'cookies?': type({}).describe(
          'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'headers?': type({}).describe(
          'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'method?': type('string').describe('The HTTP request method e.g. GET'),
        'queryParameters?': type({}).describe(
          'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'url?': type('string').describe(
          'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
        'urlPath?': type('string').describe(
          'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
        'urlPathPattern?': type('string').describe(
          'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
        'urlPattern?': type('string').describe(
          'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
      }),
    )
    .output(type({ 'count?': 'number.integer' })),
  postAdminRequestsFind: oc
    .route({
      method: 'POST',
      path: '/__admin/requests/find',
      tags: ['Requests'],
      summary: 'Find requests by criteria',
      description:
        'Retrieve details of requests logged in the journal matching the specified criteria',
      successDescription: 'Matching request details',
    })
    .input(
      type({
        'basicAuthCredentials?': type({ password: 'string', username: 'string' }).describe(
          'Pre-emptive basic auth credentials to match against',
        ),
        'bodyPatterns?': type(type({}))
          .array()
          .describe(
            'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
        'cookies?': type({}).describe(
          'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'headers?': type({}).describe(
          'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'method?': type('string').describe('The HTTP request method e.g. GET'),
        'queryParameters?': type({}).describe(
          'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'url?': type('string').describe(
          'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
        'urlPath?': type('string').describe(
          'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
        'urlPathPattern?': type('string').describe(
          'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
        'urlPattern?': type('string').describe(
          'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
      }),
    ),
  postAdminRequestsRemove: oc
    .route({
      method: 'POST',
      path: '/__admin/requests/remove',
      tags: ['Requests'],
      summary: 'Remove requests by criteria',
      description: 'Removed requests logged in the journal matching the specified criteria',
      successDescription: 'Removed request details',
    })
    .input(
      type({
        'basicAuthCredentials?': type({ password: 'string', username: 'string' }).describe(
          'Pre-emptive basic auth credentials to match against',
        ),
        'bodyPatterns?': type(type({}))
          .array()
          .describe(
            'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
        'cookies?': type({}).describe(
          'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'headers?': type({}).describe(
          'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'method?': type('string').describe('The HTTP request method e.g. GET'),
        'queryParameters?': type({}).describe(
          'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'url?': type('string').describe(
          'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
        'urlPath?': type('string').describe(
          'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
        'urlPathPattern?': type('string').describe(
          'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
        'urlPattern?': type('string').describe(
          'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
      }),
    ),
  postAdminRequestsRemoveByMetadata: oc
    .route({
      method: 'POST',
      path: '/__admin/requests/remove-by-metadata',
      tags: ['Requests'],
      summary: 'Delete requests mappings matching metadata',
      successDescription: 'Removed request details',
    })
    .input(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(type({ 'caseInsensitive?': 'boolean', equalTo: 'boolean' })).or(
                    type({ contains: 'string' }),
                  ),
                ).or(type({ matches: 'string' })),
              ).or(type({ doesNotMatch: 'string' })),
            ).or(type({ equalToJson: 'string' })),
          ).or(
            type({
              'ignoreArrayOrder?': 'boolean',
              'ignoreExtraElements?': 'boolean',
              matchesJsonPath: 'string',
            }),
          ),
        ).or(type({ equalToXml: 'string' })),
      ).or(type({ matchesXpath: 'string', 'namespaces?': type({}), 'valuePattern?': type({}) })),
    ),
  postAdminRequestsReset: oc.route({
    method: 'POST',
    path: '/__admin/requests/reset',
    tags: ['Requests'],
    summary: 'Empty the request journal',
    deprecated: true,
    successDescription: 'Successfully reset',
  }),
  getAdminRequestsUnmatched: oc.route({
    method: 'GET',
    path: '/__admin/requests/unmatched',
    tags: ['Requests'],
    summary: 'Find unmatched requests',
    description: "Get details of logged requests that weren't matched by any stub mapping",
    successDescription: 'Unmatched request details',
  }),
  getAdminRequestsUnmatchedNearMisses: oc
    .route({
      method: 'GET',
      path: '/__admin/requests/unmatched/near-misses',
      tags: ['Near Misses'],
      description: 'Retrieve near-misses for all unmatched requests',
      successDescription: 'Near misses matching criteria',
    })
    .output(
      type({
        'nearMisses?': type(
          type({
            'absoluteUrl?': type('string').describe('The full URL to match against'),
            'body?': type('string').describe('Body string to match against'),
            'cookies?': type({}).describe(
              'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            ),
            'headers?': type({}).describe(
              'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            ),
            'method?': type('string').describe('The HTTP request method'),
            'url?': type('string').describe('The path and query to match exactly against'),
          }),
        ).array(),
      }),
    ),
  getAdminRequestsRequestId: oc
    .route({
      method: 'GET',
      path: '/__admin/requests/{requestId}',
      tags: ['Requests'],
      summary: 'Get request by ID',
    })
    .input(type({ requestId: type('string') })),
  deleteAdminRequestsRequestId: oc
    .route({
      method: 'DELETE',
      path: '/__admin/requests/{requestId}',
      tags: ['Requests'],
      summary: 'Delete request by ID',
      successDescription: 'Successfully deleted',
    })
    .input(type({ requestId: type('string') })),
  postAdminReset: oc.route({
    method: 'POST',
    path: '/__admin/reset',
    tags: ['System'],
    summary: 'Reset mappings and request journal',
    description: 'Reset mappings to the default state and reset the request journal',
    successDescription: 'Successfully reset',
  }),
  getAdminScenarios: oc
    .route({
      method: 'GET',
      path: '/__admin/scenarios',
      tags: ['Scenarios'],
      summary: 'Get all scenarios',
      successDescription: 'All scenarios',
    })
    .output(
      type({
        'scenarios?': type(
          type({
            'id?': type('string').describe('The scenario ID'),
            'name?': type('string').describe('The scenario name'),
            'possibleStates?': type(
              type('string').describe('All the states this scenario can be in'),
            ).array(),
            'state?': type('string').describe('The current state of this scenario'),
          }),
        ).array(),
      }),
    ),
  postAdminScenariosReset: oc.route({
    method: 'POST',
    path: '/__admin/scenarios/reset',
    tags: ['Scenarios'],
    summary: 'Reset the state of all scenarios',
    successDescription: 'Successfully reset',
  }),
  postAdminSettings: oc
    .route({
      method: 'POST',
      path: '/__admin/settings',
      tags: ['System'],
      summary: 'Update global settings',
      successDescription: 'Settings successfully updated',
    })
    .input(
      type(
        type(
          type({
            'median?': 'number.integer',
            'sigma?': 'number',
            'type?': "'lognormal'",
          }).describe('Log normal randomly distributed response delay.'),
        ).or(
          type({
            'lower?': 'number.integer',
            'type?': "'uniform'",
            'upper?': 'number.integer',
          }).describe('Uniformly distributed random response delay.'),
        ),
      ).and(type({ 'fixedDelay?': 'number' })),
    ),
  postAdminShutdown: oc.route({
    method: 'POST',
    path: '/__admin/shutdown',
    tags: ['System'],
    description: 'Shutdown the WireMock server',
    successDescription: 'Server will be shut down',
  }),
}
