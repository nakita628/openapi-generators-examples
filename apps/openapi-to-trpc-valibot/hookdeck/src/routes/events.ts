import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event ID')),
              v.array(v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event ID'))),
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
                v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Destination ID')),
              ),
            ]),
            v.description('Filter by destination IDs'),
          ),
          source_id: v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
              v.array(v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID'))),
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
          include: v.pipe(
            v.literal('data'),
            v.description('Include the data object in the event model'),
          ),
          order_by: v.pipe(
            v.picklist(['last_attempt_at', 'created_at']),
            v.description('Sort key'),
          ),
          dir: v.pipe(v.picklist(['asc', 'desc']), v.description('Sort direction')),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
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
    )
    .output(EventPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Event ID')) }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsIdRawBody: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Event ID')) }))
    .output(RawBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsIdRetry: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Event ID')) }))
    .output(RetriedEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsIdMute: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Event ID')) }))
    .output(EventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
