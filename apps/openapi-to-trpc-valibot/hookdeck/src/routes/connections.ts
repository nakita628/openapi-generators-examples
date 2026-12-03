import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConnectionPaginatedResultSchema,
  ConnectionSchema,
  DestinationAuthMethodConfigSchema,
  DestinationHTTPMethodSchema,
  OperatorsSchema,
  RuleSchema,
  SourceAllowedHTTPMethodSchema,
  SourceCustomResponseSchema,
  VerificationConfigSchema,
} from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnections: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.array(v.pipe(v.string(), v.maxCodePoints(255))),
            ]),
            v.description('Filter by connection IDs'),
          ),
          name: v.pipe(
            v.union([
              v.nullable(v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155))),
              OperatorsSchema,
              v.array(
                v.nullable(v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155))),
              ),
            ]),
            v.description('Filter by connection name'),
          ),
          destination_id: v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.array(v.pipe(v.string(), v.maxCodePoints(255))),
            ]),
            v.description('Filter by associated destination IDs'),
          ),
          source_id: v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.array(v.pipe(v.string(), v.maxCodePoints(255))),
            ]),
            v.description('Filter by associated source IDs'),
          ),
          disabled: v.pipe(
            v.boolean(),
            v.description('Include disabled resources in the response'),
          ),
          disabled_at: v.pipe(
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
            v.description('Date the connection was disabled'),
          ),
          full_name: v.pipe(
            v.pipe(v.string(), v.regex(/^[a-z0-9-_>\s]+$/), v.maxCodePoints(155)),
            v.description(
              'Fuzzy match the concatenated source and connection name. The source name and connection name must be separated by " -> "',
            ),
          ),
          paused_at: v.pipe(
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
            v.description('Date the connection was paused'),
          ),
          order_by: v.pipe(
            v.union([
              v.picklist([
                'created_at',
                'updated_at',
                'sources.updated_at',
                'sources.created_at',
                'destinations.updated_at',
                'destinations.created_at',
              ]),
              v.pipe(
                v.array(
                  v.picklist([
                    'created_at',
                    'updated_at',
                    'sources.updated_at',
                    'sources.created_at',
                    'destinations.updated_at',
                    'destinations.created_at',
                  ]),
                ),
                v.length(2),
              ),
            ]),
            v.description('Sort key(s)'),
          ),
          dir: v.pipe(
            v.union([
              v.picklist(['asc', 'desc']),
              v.pipe(v.array(v.picklist(['asc', 'desc'])), v.length(2)),
            ]),
            v.description('Sort direction(s)'),
          ),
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
    .output(ConnectionPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnections: t.procedure
    .input(
      v.partial(
        v.strictObject({
          name: v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155))),
            v.description('A unique name of the connection for the source'),
          ),
          description: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
            v.description('Description for the connection'),
          ),
          destination_id: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('ID of a destination to bind to the connection'),
          ),
          source_id: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('ID of a source to bind to the connection'),
          ),
          destination: v.pipe(
            v.strictObject({
              name: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
                v.description('Name for the destination'),
              ),
              description: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
                  v.description('Description for the destination'),
                ),
              ),
              url: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.string(), v.url())),
                  v.description('Endpoint of the destination'),
                ),
              ),
              cli_path: v.optional(
                v.pipe(v.nullable(v.string()), v.description('Path for the CLI destination')),
              ),
              rate_limit: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description(
                    'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
                  ),
                ),
              ),
              rate_limit_period: v.optional(
                v.pipe(
                  v.nullable(v.picklist(['second', 'minute', 'hour', 'concurrent'])),
                  v.description(
                    'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
                  ),
                ),
              ),
              http_method: v.optional(DestinationHTTPMethodSchema),
              auth_method: v.optional(DestinationAuthMethodConfigSchema),
              path_forwarding_disabled: v.optional(v.boolean()),
            }),
            v.description('Destination input object'),
          ),
          source: v.pipe(
            v.strictObject({
              name: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
                v.description('A unique name for the source'),
              ),
              description: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
                  v.description('Description for the source'),
                ),
              ),
              allowed_http_methods: v.optional(SourceAllowedHTTPMethodSchema),
              custom_response: v.optional(SourceCustomResponseSchema),
              verification: v.optional(VerificationConfigSchema),
            }),
            v.description('Source input object'),
          ),
          rules: v.array(RuleSchema),
        }),
      ),
    )
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnections: t.procedure
    .input(
      v.partial(
        v.strictObject({
          name: v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155))),
            v.description('A unique name of the connection for the source'),
          ),
          description: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
            v.description('Description for the connection'),
          ),
          destination_id: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('ID of a destination to bind to the connection'),
          ),
          source_id: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('ID of a source to bind to the connection'),
          ),
          destination: v.pipe(
            v.strictObject({
              name: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
                v.description('Name for the destination'),
              ),
              description: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
                  v.description('Description for the destination'),
                ),
              ),
              url: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.string(), v.url())),
                  v.description('Endpoint of the destination'),
                ),
              ),
              cli_path: v.optional(
                v.pipe(v.nullable(v.string()), v.description('Path for the CLI destination')),
              ),
              rate_limit: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description(
                    'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
                  ),
                ),
              ),
              rate_limit_period: v.optional(
                v.pipe(
                  v.nullable(v.picklist(['second', 'minute', 'hour', 'concurrent'])),
                  v.description(
                    'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
                  ),
                ),
              ),
              http_method: v.optional(DestinationHTTPMethodSchema),
              auth_method: v.optional(DestinationAuthMethodConfigSchema),
              path_forwarding_disabled: v.optional(v.boolean()),
            }),
            v.description('Destination input object'),
          ),
          source: v.pipe(
            v.strictObject({
              name: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
                v.description('A unique name for the source'),
              ),
              description: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
                  v.description('Description for the source'),
                ),
              ),
              allowed_http_methods: v.optional(SourceAllowedHTTPMethodSchema),
              custom_response: v.optional(SourceCustomResponseSchema),
              verification: v.optional(VerificationConfigSchema),
            }),
            v.description('Source input object'),
          ),
          rules: v.array(RuleSchema),
        }),
      ),
    )
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsCount: t.procedure
    .input(
      v.partial(
        v.object({
          destination_id: v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.array(v.pipe(v.string(), v.maxCodePoints(255))),
            ]),
            v.description('Filter by associated destination IDs'),
          ),
          source_id: v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.array(v.pipe(v.string(), v.maxCodePoints(255))),
            ]),
            v.description('Filter by associated source IDs'),
          ),
          disabled: v.pipe(
            v.boolean(),
            v.description('Include disabled resources in the response'),
          ),
          disabled_at: v.pipe(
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
            v.description('Date the connection was disabled'),
          ),
          paused_at: v.pipe(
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
            v.description('Date the connection was paused'),
          ),
        }),
      ),
    )
    .output(
      v.strictObject({
        count: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Count of connections'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Connection ID')) }))
    .output(ConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('Connection ID')),
        name: v.optional(
          v.nullable(v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155))),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
            v.description('Description for the connection'),
          ),
        ),
        rules: v.optional(v.array(RuleSchema)),
      }),
    )
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.strictObject({ id: v.pipe(v.string(), v.description('ID of the connection')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdDisable: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Connection ID')) }))
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdArchive: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Connection ID')) }))
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdEnable: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Connection ID')) }))
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdUnarchive: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Connection ID')) }))
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdPause: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Connection ID')) }))
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdUnpause: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Connection ID')) }))
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
