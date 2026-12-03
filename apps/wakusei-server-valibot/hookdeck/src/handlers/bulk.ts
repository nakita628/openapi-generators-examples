import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AttemptErrorCodesSchema,
  BatchOperationPaginatedResultSchema,
  BatchOperationSchema,
  EventStatusSchema,
  OperatorsSchema,
  RequestRejectionCauseSchema,
} from '../components'

export const getBulkEventsRetry = os
  .route({
    method: 'GET',
    path: '/bulk/events/retry',
    tags: ['Bulk retry events'],
    summary: 'Get events bulk retries',
    successDescription: 'List of events bulk retries',
  })
  .input(
    v.object({
      cancelled_at: v.optional(
        v.pipe(
          v.union([
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            OperatorsSchema,
          ]),
          v.description('Filter by date the bulk retry was cancelled'),
        ),
      ),
      completed_at: v.optional(
        v.pipe(
          v.union([
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            OperatorsSchema,
          ]),
          v.description('Filter by date the bulk retry completed'),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.union([
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            OperatorsSchema,
          ]),
          v.description('Filter by date the bulk retry was created'),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.union([
            v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bulk retry ID')),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bulk retry ID')),
              ),
            ),
          ]),
          v.description('Filter by bulk retry IDs'),
        ),
      ),
      query: v.optional(
        v.pipe(
          v.partial(
            v.strictObject({
              id: v.pipe(
                v.union([
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event ID')),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event ID')),
                    ),
                  ),
                ]),
                v.description('Filter by event IDs'),
              ),
              status: v.pipe(
                v.union([
                  EventStatusSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(EventStatusSchema),
                  ),
                ]),
                v.description('Lifecyle status of the event'),
              ),
              webhook_id: v.pipe(
                v.union([
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Webhook ID')),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Webhook ID')),
                    ),
                  ),
                ]),
                v.description('Filter by webhook connection IDs'),
              ),
              destination_id: v.pipe(
                v.union([
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Destination ID')),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(255)),
                        v.description('Destination ID'),
                      ),
                    ),
                  ),
                ]),
                v.description('Filter by destination IDs'),
              ),
              source_id: v.pipe(
                v.union([
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
                    ),
                  ),
                ]),
                v.description('Filter by source IDs'),
              ),
              attempts: v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                  ),
                  OperatorsSchema,
                ]),
                v.description('Filter by number of attempts'),
              ),
              response_status: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.union([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 200, maximum: 600 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(200),
                        v.maxValue(600),
                      ),
                      OperatorsSchema,
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer', minimum: 200, maximum: 600 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(200),
                            v.maxValue(600),
                          ),
                        ),
                      ),
                    ]),
                  ),
                ),
                v.description('Filter by HTTP response status code'),
              ),
              successful_at: v.pipe(
                v.nullable(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    OperatorsSchema,
                  ]),
                ),
                v.description('Filter by `successful_at` date using a date operator'),
              ),
              created_at: v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  OperatorsSchema,
                ]),
                v.description('Filter by `created_at` date using a date operator'),
              ),
              error_code: v.pipe(
                v.union([
                  AttemptErrorCodesSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(AttemptErrorCodesSchema),
                  ),
                ]),
                v.description('Filter by error code code'),
              ),
              cli_id: v.pipe(
                v.nullable(
                  v.union([
                    v.string(),
                    v.partial(
                      v.strictObject({
                        any: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        all: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                      }),
                    ),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                  ]),
                ),
                v.description('Filter by CLI IDs. `?[any]=true` operator for any CLI.'),
              ),
              last_attempt_at: v.pipe(
                v.nullable(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    OperatorsSchema,
                  ]),
                ),
                v.description('Filter by `last_attempt_at` date using a date operator'),
              ),
              search_term: v.pipe(
                v.pipe(v.string(), v.minCodePoints(3)),
                v.description(
                  'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
                ),
              ),
              headers: v.pipe(
                v.union([v.string(), v.partial(v.strictObject({}))]),
                v.description('URL Encoded string of the JSON to match to the data headers'),
              ),
              body: v.pipe(
                v.union([v.string(), v.partial(v.strictObject({}))]),
                v.description('URL Encoded string of the JSON to match to the data body'),
              ),
              parsed_query: v.pipe(
                v.union([v.string(), v.partial(v.strictObject({}))]),
                v.description(
                  'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
                ),
              ),
              path: v.pipe(
                v.string(),
                v.description('URL Encoded string of the value to match partially to the path'),
              ),
              cli_user_id: v.nullable(
                v.union([
                  v.string(),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                ]),
              ),
              issue_id: v.union([
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                ),
              ]),
              event_data_id: v.union([
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                ),
              ]),
              bulk_retry_id: v.union([
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                ),
              ]),
            }),
          ),
          v.description(
            'Filter for events to be included in the bulk retry, use query parameters of [Event](#events)',
          ),
        ),
      ),
      query_partial_match: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Allow partial filter match on query property'),
        ),
      ),
      in_progress: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Indicates if the bulk retry is currently in progress'),
        ),
      ),
      order_by: v.optional(
        v.pipe(
          v.union([
            v.literal('created_at'),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('created_at')),
              v.length(2),
            ),
          ]),
          v.description('Sort key(s)'),
        ),
      ),
      dir: v.optional(
        v.pipe(
          v.union([
            v.picklist(['asc', 'desc']),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['asc', 'desc'])),
              v.length(2),
            ),
          ]),
          v.description('Sort direction(s)'),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(255),
          ),
          v.description('Result set size'),
        ),
      ),
      next: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The ID to provide in the query to get the next set of results'),
        ),
      ),
      prev: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The ID to provide in the query to get the previous set of results'),
        ),
      ),
    }),
  )
  .output(BatchOperationPaginatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBulkEventsRetry = os
  .route({
    method: 'POST',
    path: '/bulk/events/retry',
    tags: ['Bulk retry events'],
    summary: 'Create an events bulk retry',
    successDescription: 'A single events bulk retry',
  })
  .input(
    v.partial(
      v.strictObject({
        query: v.pipe(
          v.partial(
            v.strictObject({
              id: v.pipe(
                v.union([
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event ID')),
                  v.array(
                    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event ID')),
                  ),
                ]),
                v.description('Filter by event IDs'),
              ),
              status: v.pipe(
                v.union([EventStatusSchema, v.array(EventStatusSchema)]),
                v.description('Lifecyle status of the event'),
              ),
              webhook_id: v.pipe(
                v.union([
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Webhook ID')),
                  v.array(
                    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Webhook ID')),
                  ),
                ]),
                v.description('Filter by webhook connection IDs'),
              ),
              destination_id: v.pipe(
                v.union([
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Destination ID')),
                  v.array(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(255)),
                      v.description('Destination ID'),
                    ),
                  ),
                ]),
                v.description('Filter by destination IDs'),
              ),
              source_id: v.pipe(
                v.union([
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
                  v.array(
                    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
                  ),
                ]),
                v.description('Filter by source IDs'),
              ),
              attempts: v.pipe(
                v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), OperatorsSchema]),
                v.description('Filter by number of attempts'),
              ),
              response_status: v.pipe(
                v.nullable(
                  v.union([
                    v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(600)),
                    OperatorsSchema,
                    v.array(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(600))),
                  ]),
                ),
                v.description('Filter by HTTP response status code'),
              ),
              successful_at: v.pipe(
                v.nullable(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    OperatorsSchema,
                  ]),
                ),
                v.description('Filter by `successful_at` date using a date operator'),
              ),
              created_at: v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  OperatorsSchema,
                ]),
                v.description('Filter by `created_at` date using a date operator'),
              ),
              error_code: v.pipe(
                v.union([AttemptErrorCodesSchema, v.array(AttemptErrorCodesSchema)]),
                v.description('Filter by error code code'),
              ),
              cli_id: v.pipe(
                v.nullable(
                  v.union([
                    v.string(),
                    v.partial(v.strictObject({ any: v.boolean(), all: v.boolean() })),
                    v.array(v.string()),
                  ]),
                ),
                v.description('Filter by CLI IDs. `?[any]=true` operator for any CLI.'),
              ),
              last_attempt_at: v.pipe(
                v.nullable(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    OperatorsSchema,
                  ]),
                ),
                v.description('Filter by `last_attempt_at` date using a date operator'),
              ),
              search_term: v.pipe(
                v.pipe(v.string(), v.minCodePoints(3)),
                v.description(
                  'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
                ),
              ),
              headers: v.pipe(
                v.union([v.string(), v.partial(v.strictObject({}))]),
                v.description('URL Encoded string of the JSON to match to the data headers'),
              ),
              body: v.pipe(
                v.union([v.string(), v.partial(v.strictObject({}))]),
                v.description('URL Encoded string of the JSON to match to the data body'),
              ),
              parsed_query: v.pipe(
                v.union([v.string(), v.partial(v.strictObject({}))]),
                v.description(
                  'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
                ),
              ),
              path: v.pipe(
                v.string(),
                v.description('URL Encoded string of the value to match partially to the path'),
              ),
              cli_user_id: v.nullable(v.union([v.string(), v.array(v.string())])),
              issue_id: v.union([
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.array(v.pipe(v.string(), v.maxCodePoints(255))),
              ]),
              event_data_id: v.union([
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.array(v.pipe(v.string(), v.maxCodePoints(255))),
              ]),
              bulk_retry_id: v.union([
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.array(v.pipe(v.string(), v.maxCodePoints(255))),
              ]),
            }),
          ),
          v.description('Filter properties for the events to be included in the bulk retry'),
        ),
      }),
    ),
  )
  .output(BatchOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBulkEventsRetryPlan = os
  .route({
    method: 'GET',
    path: '/bulk/events/retry/plan',
    tags: ['Bulk retry events'],
    summary: 'Generate an events bulk retry plan',
    successDescription: 'Events bulk retry plan',
  })
  .input(
    v.object({
      query: v.optional(
        v.pipe(
          v.partial(
            v.strictObject({
              id: v.pipe(
                v.union([
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event ID')),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event ID')),
                    ),
                  ),
                ]),
                v.description('Filter by event IDs'),
              ),
              status: v.pipe(
                v.union([
                  EventStatusSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(EventStatusSchema),
                  ),
                ]),
                v.description('Lifecyle status of the event'),
              ),
              webhook_id: v.pipe(
                v.union([
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Webhook ID')),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Webhook ID')),
                    ),
                  ),
                ]),
                v.description('Filter by webhook connection IDs'),
              ),
              destination_id: v.pipe(
                v.union([
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Destination ID')),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(255)),
                        v.description('Destination ID'),
                      ),
                    ),
                  ),
                ]),
                v.description('Filter by destination IDs'),
              ),
              source_id: v.pipe(
                v.union([
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
                    ),
                  ),
                ]),
                v.description('Filter by source IDs'),
              ),
              attempts: v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                  ),
                  OperatorsSchema,
                ]),
                v.description('Filter by number of attempts'),
              ),
              response_status: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.union([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 200, maximum: 600 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(200),
                        v.maxValue(600),
                      ),
                      OperatorsSchema,
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer', minimum: 200, maximum: 600 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(200),
                            v.maxValue(600),
                          ),
                        ),
                      ),
                    ]),
                  ),
                ),
                v.description('Filter by HTTP response status code'),
              ),
              successful_at: v.pipe(
                v.nullable(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    OperatorsSchema,
                  ]),
                ),
                v.description('Filter by `successful_at` date using a date operator'),
              ),
              created_at: v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  OperatorsSchema,
                ]),
                v.description('Filter by `created_at` date using a date operator'),
              ),
              error_code: v.pipe(
                v.union([
                  AttemptErrorCodesSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(AttemptErrorCodesSchema),
                  ),
                ]),
                v.description('Filter by error code code'),
              ),
              cli_id: v.pipe(
                v.nullable(
                  v.union([
                    v.string(),
                    v.partial(
                      v.strictObject({
                        any: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        all: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                      }),
                    ),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                  ]),
                ),
                v.description('Filter by CLI IDs. `?[any]=true` operator for any CLI.'),
              ),
              last_attempt_at: v.pipe(
                v.nullable(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    OperatorsSchema,
                  ]),
                ),
                v.description('Filter by `last_attempt_at` date using a date operator'),
              ),
              search_term: v.pipe(
                v.pipe(v.string(), v.minCodePoints(3)),
                v.description(
                  'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
                ),
              ),
              headers: v.pipe(
                v.union([v.string(), v.partial(v.strictObject({}))]),
                v.description('URL Encoded string of the JSON to match to the data headers'),
              ),
              body: v.pipe(
                v.union([v.string(), v.partial(v.strictObject({}))]),
                v.description('URL Encoded string of the JSON to match to the data body'),
              ),
              parsed_query: v.pipe(
                v.union([v.string(), v.partial(v.strictObject({}))]),
                v.description(
                  'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
                ),
              ),
              path: v.pipe(
                v.string(),
                v.description('URL Encoded string of the value to match partially to the path'),
              ),
              cli_user_id: v.nullable(
                v.union([
                  v.string(),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                ]),
              ),
              issue_id: v.union([
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                ),
              ]),
              event_data_id: v.union([
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                ),
              ]),
              bulk_retry_id: v.union([
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                ),
              ]),
            }),
          ),
          v.description('Filter properties for the events to be included in the bulk retry'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.strictObject({
        estimated_batch: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Number of batches required to complete the bulk retry'),
        ),
        estimated_count: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Number of estimated events to be retried'),
        ),
        progress: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description('Progression of the batch operations, values 0 - 1'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBulkEventsRetryId = os
  .route({
    method: 'GET',
    path: '/bulk/events/retry/{id}',
    tags: ['Bulk retry events'],
    summary: 'Get an events bulk retry',
    successDescription: 'A single events bulk retry',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('Bulk retry ID')) }))
  .output(BatchOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBulkEventsRetryIdCancel = os
  .route({
    method: 'POST',
    path: '/bulk/events/retry/{id}/cancel',
    tags: ['Bulk retry events'],
    summary: 'Cancel an events bulk retry',
    successDescription: 'A single events bulk retry',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('Bulk retry ID')) }))
  .output(BatchOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBulkIgnoredEventsRetry = os
  .route({
    method: 'GET',
    path: '/bulk/ignored-events/retry',
    tags: ['Bulk retry ignored events'],
    summary: 'Get ignored events bulk retries',
    successDescription: 'List of ignored events bulk retries',
  })
  .input(
    v.object({
      cancelled_at: v.optional(
        v.pipe(
          v.union([
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            OperatorsSchema,
          ]),
          v.description('Filter by date the bulk retry was cancelled'),
        ),
      ),
      completed_at: v.optional(
        v.pipe(
          v.union([
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            OperatorsSchema,
          ]),
          v.description('Filter by date the bulk retry completed'),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.union([
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            OperatorsSchema,
          ]),
          v.description('Filter by date the bulk retry was created'),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.union([
            v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bulk retry ID')),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bulk retry ID')),
              ),
            ),
          ]),
          v.description('Filter by bulk retry IDs'),
        ),
      ),
      query: v.optional(
        v.pipe(
          v.partial(
            v.strictObject({
              cause: v.pipe(
                v.union([
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                  ),
                ]),
                v.description('The cause of the ignored event'),
              ),
              webhook_id: v.pipe(
                v.union([
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                  ),
                ]),
                v.description('Connection ID of the ignored event'),
              ),
              transformation_id: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.description(
                  'The associated transformation ID (only applicable to the cause `TRANSFORMATION_FAILED`)',
                ),
              ),
            }),
          ),
          v.description('Filter by the bulk retry ignored event query object'),
        ),
      ),
      query_partial_match: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Allow partial filter match on query property'),
        ),
      ),
      in_progress: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Indicates if the bulk retry is currently in progress'),
        ),
      ),
      order_by: v.optional(
        v.pipe(
          v.union([
            v.literal('created_at'),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('created_at')),
              v.length(2),
            ),
          ]),
          v.description('Sort key(s)'),
        ),
      ),
      dir: v.optional(
        v.pipe(
          v.union([
            v.picklist(['asc', 'desc']),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['asc', 'desc'])),
              v.length(2),
            ),
          ]),
          v.description('Sort direction(s)'),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(255),
          ),
          v.description('Result set size'),
        ),
      ),
      next: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The ID to provide in the query to get the next set of results'),
        ),
      ),
      prev: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The ID to provide in the query to get the previous set of results'),
        ),
      ),
    }),
  )
  .output(BatchOperationPaginatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBulkIgnoredEventsRetry = os
  .route({
    method: 'POST',
    path: '/bulk/ignored-events/retry',
    tags: ['Bulk retry ignored events'],
    summary: 'Create an ignored events bulk retry',
    successDescription: 'A single ignored events bulk retry',
  })
  .input(
    v.partial(
      v.strictObject({
        query: v.pipe(
          v.partial(
            v.strictObject({
              cause: v.pipe(
                v.union([
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                ]),
                v.description('The cause of the ignored event'),
              ),
              webhook_id: v.pipe(
                v.union([
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                ]),
                v.description('Connection ID of the ignored event'),
              ),
              transformation_id: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.description(
                  'The associated transformation ID (only applicable to the cause `TRANSFORMATION_FAILED`)',
                ),
              ),
            }),
          ),
          v.description('Filter by the bulk retry ignored event query object'),
        ),
      }),
    ),
  )
  .output(BatchOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBulkIgnoredEventsRetryPlan = os
  .route({
    method: 'GET',
    path: '/bulk/ignored-events/retry/plan',
    tags: ['Bulk retry ignored events'],
    summary: 'Generate an ignored events bulk retry plan',
    successDescription: 'Ignored events bulk retry plan',
  })
  .input(
    v.object({
      query: v.optional(
        v.pipe(
          v.partial(
            v.strictObject({
              cause: v.pipe(
                v.union([
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                  ),
                ]),
                v.description('The cause of the ignored event'),
              ),
              webhook_id: v.pipe(
                v.union([
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                  ),
                ]),
                v.description('Connection ID of the ignored event'),
              ),
              transformation_id: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.description(
                  'The associated transformation ID (only applicable to the cause `TRANSFORMATION_FAILED`)',
                ),
              ),
            }),
          ),
          v.description('Filter by the bulk retry ignored event query object'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.strictObject({
        estimated_batch: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Number of batches required to complete the bulk retry'),
        ),
        estimated_count: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Number of estimated events to be retried'),
        ),
        progress: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description('Progression of the batch operations, values 0 - 1'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBulkIgnoredEventsRetryId = os
  .route({
    method: 'GET',
    path: '/bulk/ignored-events/retry/{id}',
    tags: ['Bulk retry ignored events'],
    summary: 'Get an ignored events bulk retry',
    successDescription: 'A single ignored events bulk retry',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('Bulk retry ID')) }))
  .output(BatchOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBulkIgnoredEventsRetryIdCancel = os
  .route({
    method: 'POST',
    path: '/bulk/ignored-events/retry/{id}/cancel',
    tags: ['Bulk retry ignored events'],
    summary: 'Cancel an ignored events bulk retry',
    successDescription: 'A single ignored events bulk retry',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('Bulk retry ID')) }))
  .output(BatchOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBulkRequestsRetry = os
  .route({
    method: 'GET',
    path: '/bulk/requests/retry',
    tags: ['Bulk retry requests'],
    summary: 'Get request bulk retries',
    successDescription: 'List of request bulk retries',
  })
  .input(
    v.object({
      cancelled_at: v.optional(
        v.pipe(
          v.union([
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            OperatorsSchema,
          ]),
          v.description('Filter by date the bulk retry was cancelled'),
        ),
      ),
      completed_at: v.optional(
        v.pipe(
          v.union([
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            OperatorsSchema,
          ]),
          v.description('Filter by date the bulk retry completed'),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.union([
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            OperatorsSchema,
          ]),
          v.description('Filter by date the bulk retry was created'),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.union([
            v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bulk retry ID')),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bulk retry ID')),
              ),
            ),
          ]),
          v.description('Filter by bulk retry IDs'),
        ),
      ),
      in_progress: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Indicates if the bulk retry is currently in progress'),
        ),
      ),
      query: v.optional(
        v.pipe(
          v.partial(
            v.strictObject({
              id: v.pipe(
                v.union([
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Request ID')),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Request ID')),
                    ),
                  ),
                ]),
                v.description('Filter by requests IDs'),
              ),
              status: v.pipe(
                v.picklist(['accepted', 'rejected']),
                v.description('Filter by status'),
              ),
              rejection_cause: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.union([
                      RequestRejectionCauseSchema,
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(RequestRejectionCauseSchema),
                      ),
                    ]),
                  ),
                ),
                v.description('Filter by rejection cause'),
              ),
              source_id: v.pipe(
                v.union([
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
                    ),
                  ),
                ]),
                v.description('Filter by source IDs'),
              ),
              verified: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Filter by verification status'),
              ),
              search_term: v.pipe(
                v.pipe(v.string(), v.minCodePoints(3)),
                v.description(
                  'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
                ),
              ),
              headers: v.pipe(
                v.union([v.string(), v.partial(v.strictObject({}))]),
                v.description('URL Encoded string of the JSON to match to the data headers'),
              ),
              body: v.pipe(
                v.union([v.string(), v.partial(v.strictObject({}))]),
                v.description('URL Encoded string of the JSON to match to the data body'),
              ),
              parsed_query: v.pipe(
                v.union([v.string(), v.partial(v.strictObject({}))]),
                v.description(
                  'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
                ),
              ),
              path: v.pipe(
                v.string(),
                v.description('URL Encoded string of the value to match partially to the path'),
              ),
              ignored_count: v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                  ),
                  OperatorsSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 0 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(0),
                      ),
                    ),
                  ),
                ]),
                v.description('Filter by count of ignored events'),
              ),
              events_count: v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                  ),
                  OperatorsSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 0 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(0),
                      ),
                    ),
                  ),
                ]),
                v.description('Filter by count of events'),
              ),
              ingested_at: v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  OperatorsSchema,
                ]),
                v.description('Filter by event ingested date'),
              ),
              bulk_retry_id: v.union([
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                ),
              ]),
              include: v.literal('data'),
              order_by: v.pipe(
                v.picklist(['ingested_at', 'created_at']),
                v.description('Sort key'),
              ),
              dir: v.pipe(v.picklist(['asc', 'desc']), v.description('Sort direction')),
              limit: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                  v.maxValue(255),
                ),
                v.description('Result set size'),
              ),
              next: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.description('The ID to provide in the query to get the next set of results'),
              ),
              prev: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.description('The ID to provide in the query to get the previous set of results'),
              ),
            }),
          ),
          v.description(
            'Filter properties for the events to be included in the bulk retry, use query parameters of [Requests](#requests)',
          ),
        ),
      ),
      query_partial_match: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Allow partial filter match on query property'),
        ),
      ),
      order_by: v.optional(
        v.pipe(
          v.union([
            v.literal('created_at'),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('created_at')),
              v.length(2),
            ),
          ]),
          v.description('Sort key(s)'),
        ),
      ),
      dir: v.optional(
        v.pipe(
          v.union([
            v.picklist(['asc', 'desc']),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['asc', 'desc'])),
              v.length(2),
            ),
          ]),
          v.description('Sort direction(s)'),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(255),
          ),
          v.description('Result set size'),
        ),
      ),
      next: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The ID to provide in the query to get the next set of results'),
        ),
      ),
      prev: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The ID to provide in the query to get the previous set of results'),
        ),
      ),
    }),
  )
  .output(BatchOperationPaginatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBulkRequestsRetry = os
  .route({
    method: 'POST',
    path: '/bulk/requests/retry',
    tags: ['Bulk retry requests'],
    summary: 'Create a requests bulk retry',
    successDescription: 'A single requests bulk retry',
  })
  .input(
    v.partial(
      v.strictObject({
        query: v.pipe(
          v.partial(
            v.strictObject({
              id: v.pipe(
                v.union([
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Request ID')),
                  v.array(
                    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Request ID')),
                  ),
                ]),
                v.description('Filter by requests IDs'),
              ),
              status: v.pipe(
                v.picklist(['accepted', 'rejected']),
                v.description('Filter by status'),
              ),
              rejection_cause: v.pipe(
                v.nullable(
                  v.union([RequestRejectionCauseSchema, v.array(RequestRejectionCauseSchema)]),
                ),
                v.description('Filter by rejection cause'),
              ),
              source_id: v.pipe(
                v.union([
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
                  v.array(
                    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
                  ),
                ]),
                v.description('Filter by source IDs'),
              ),
              verified: v.pipe(v.boolean(), v.description('Filter by verification status')),
              search_term: v.pipe(
                v.pipe(v.string(), v.minCodePoints(3)),
                v.description(
                  'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
                ),
              ),
              headers: v.pipe(
                v.union([v.string(), v.partial(v.strictObject({}))]),
                v.description('URL Encoded string of the JSON to match to the data headers'),
              ),
              body: v.pipe(
                v.union([v.string(), v.partial(v.strictObject({}))]),
                v.description('URL Encoded string of the JSON to match to the data body'),
              ),
              parsed_query: v.pipe(
                v.union([v.string(), v.partial(v.strictObject({}))]),
                v.description(
                  'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
                ),
              ),
              path: v.pipe(
                v.string(),
                v.description('URL Encoded string of the value to match partially to the path'),
              ),
              ignored_count: v.pipe(
                v.union([
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  OperatorsSchema,
                  v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
                ]),
                v.description('Filter by count of ignored events'),
              ),
              events_count: v.pipe(
                v.union([
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  OperatorsSchema,
                  v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
                ]),
                v.description('Filter by count of events'),
              ),
              ingested_at: v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  OperatorsSchema,
                ]),
                v.description('Filter by event ingested date'),
              ),
              bulk_retry_id: v.union([
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.array(v.pipe(v.string(), v.maxCodePoints(255))),
              ]),
            }),
          ),
          v.description(
            'Filter properties for the events to be included in the bulk retry, use query parameters of [Requests](#requests)',
          ),
        ),
      }),
    ),
  )
  .output(BatchOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBulkRequestsRetryPlan = os
  .route({
    method: 'GET',
    path: '/bulk/requests/retry/plan',
    tags: ['Bulk retry requests'],
    summary: 'Generate a requests bulk retry plan',
    successDescription: 'Requests bulk retry plan',
  })
  .input(
    v.object({
      query: v.optional(
        v.pipe(
          v.partial(
            v.strictObject({
              id: v.pipe(
                v.union([
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Request ID')),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Request ID')),
                    ),
                  ),
                ]),
                v.description('Filter by requests IDs'),
              ),
              status: v.pipe(
                v.picklist(['accepted', 'rejected']),
                v.description('Filter by status'),
              ),
              rejection_cause: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.union([
                      RequestRejectionCauseSchema,
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(RequestRejectionCauseSchema),
                      ),
                    ]),
                  ),
                ),
                v.description('Filter by rejection cause'),
              ),
              source_id: v.pipe(
                v.union([
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
                    ),
                  ),
                ]),
                v.description('Filter by source IDs'),
              ),
              verified: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Filter by verification status'),
              ),
              search_term: v.pipe(
                v.pipe(v.string(), v.minCodePoints(3)),
                v.description(
                  'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
                ),
              ),
              headers: v.pipe(
                v.union([v.string(), v.partial(v.strictObject({}))]),
                v.description('URL Encoded string of the JSON to match to the data headers'),
              ),
              body: v.pipe(
                v.union([v.string(), v.partial(v.strictObject({}))]),
                v.description('URL Encoded string of the JSON to match to the data body'),
              ),
              parsed_query: v.pipe(
                v.union([v.string(), v.partial(v.strictObject({}))]),
                v.description(
                  'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
                ),
              ),
              path: v.pipe(
                v.string(),
                v.description('URL Encoded string of the value to match partially to the path'),
              ),
              ignored_count: v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                  ),
                  OperatorsSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 0 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(0),
                      ),
                    ),
                  ),
                ]),
                v.description('Filter by count of ignored events'),
              ),
              events_count: v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                  ),
                  OperatorsSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 0 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(0),
                      ),
                    ),
                  ),
                ]),
                v.description('Filter by count of events'),
              ),
              ingested_at: v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  OperatorsSchema,
                ]),
                v.description('Filter by event ingested date'),
              ),
              bulk_retry_id: v.union([
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                ),
              ]),
            }),
          ),
          v.description(
            'Filter properties for the events to be included in the bulk retry, use query parameters of [Requests](#requests)',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.strictObject({
        estimated_batch: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Number of batches required to complete the bulk retry'),
        ),
        estimated_count: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Number of estimated events to be retried'),
        ),
        progress: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description('Progression of the batch operations, values 0 - 1'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBulkRequestsRetryId = os
  .route({
    method: 'GET',
    path: '/bulk/requests/retry/{id}',
    tags: ['Bulk retry requests'],
    summary: 'Get a requests bulk retry',
    successDescription: 'A single requests bulk retry',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('Bulk retry ID')) }))
  .output(BatchOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBulkRequestsRetryIdCancel = os
  .route({
    method: 'POST',
    path: '/bulk/requests/retry/{id}/cancel',
    tags: ['Bulk retry requests'],
    summary: 'Cancel a requests bulk retry',
    successDescription: 'A single requests bulk retry',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('Bulk retry ID')) }))
  .output(BatchOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
