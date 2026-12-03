import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AttemptErrorCodesSchema,
  EventPaginatedResultSchema,
  EventSchema,
  EventStatusSchema,
  OperatorsSchema,
  RawBodySchema,
  RetriedEventSchema,
} from '../components'

export const getEvents = os
  .route({
    method: 'GET',
    path: '/events',
    tags: ['Events'],
    summary: 'Get events',
    successDescription: 'List of events',
  })
  .input(
    v.object({
      id: v.optional(
        v.pipe(
          v.union([
            v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event ID')),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event ID'))),
            ),
          ]),
          v.description('Filter by event IDs'),
        ),
      ),
      status: v.optional(
        v.pipe(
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
      ),
      webhook_id: v.optional(
        v.pipe(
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
      ),
      destination_id: v.optional(
        v.pipe(
          v.union([
            v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Destination ID')),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Destination ID')),
              ),
            ),
          ]),
          v.description('Filter by destination IDs'),
        ),
      ),
      source_id: v.optional(
        v.pipe(
          v.union([
            v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID'))),
            ),
          ]),
          v.description('Filter by source IDs'),
        ),
      ),
      attempts: v.optional(
        v.pipe(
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
      ),
      response_status: v.optional(
        v.pipe(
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
      ),
      successful_at: v.optional(
        v.pipe(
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
      ),
      created_at: v.optional(
        v.pipe(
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
      ),
      error_code: v.optional(
        v.pipe(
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
      ),
      cli_id: v.optional(
        v.pipe(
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
      ),
      last_attempt_at: v.optional(
        v.pipe(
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
      ),
      search_term: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(3)),
          v.description(
            'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
          ),
        ),
      ),
      headers: v.optional(
        v.pipe(
          v.union([v.string(), v.partial(v.strictObject({}))]),
          v.description('URL Encoded string of the JSON to match to the data headers'),
        ),
      ),
      body: v.optional(
        v.pipe(
          v.union([v.string(), v.partial(v.strictObject({}))]),
          v.description('URL Encoded string of the JSON to match to the data body'),
        ),
      ),
      parsed_query: v.optional(
        v.pipe(
          v.union([v.string(), v.partial(v.strictObject({}))]),
          v.description(
            'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
          ),
        ),
      ),
      path: v.optional(
        v.pipe(
          v.string(),
          v.description('URL Encoded string of the value to match partially to the path'),
        ),
      ),
      cli_user_id: v.optional(
        v.nullable(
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
      ),
      issue_id: v.optional(
        v.union([
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.maxCodePoints(255))),
          ),
        ]),
      ),
      event_data_id: v.optional(
        v.union([
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.maxCodePoints(255))),
          ),
        ]),
      ),
      bulk_retry_id: v.optional(
        v.union([
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.maxCodePoints(255))),
          ),
        ]),
      ),
      include: v.optional(
        v.pipe(v.literal('data'), v.description('Include the data object in the event model')),
      ),
      order_by: v.optional(
        v.pipe(v.picklist(['last_attempt_at', 'created_at']), v.description('Sort key')),
      ),
      dir: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.description('Sort direction'))),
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
  .output(EventPaginatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsId = os
  .route({
    method: 'GET',
    path: '/events/{id}',
    tags: ['Events'],
    summary: 'Get an event',
    successDescription: 'A single event',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('Event ID')) }))
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsIdRawBody = os
  .route({
    method: 'GET',
    path: '/events/{id}/raw_body',
    tags: ['Events'],
    summary: 'Get a event raw body data',
    successDescription: 'A request raw body data',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('Event ID')) }))
  .output(RawBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsIdRetry = os
  .route({
    method: 'POST',
    path: '/events/{id}/retry',
    tags: ['Events'],
    summary: 'Retry an event',
    successDescription: 'Retried event with event attempt',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('Event ID')) }))
  .output(RetriedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEventsIdMute = os
  .route({
    method: 'PUT',
    path: '/events/{id}/mute',
    tags: ['Events'],
    summary: 'Mute an event',
    successDescription: 'A single event',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('Event ID')) }))
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
