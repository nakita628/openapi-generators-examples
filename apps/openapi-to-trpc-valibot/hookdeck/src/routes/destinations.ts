import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DestinationAuthMethodConfigSchema,
  DestinationHTTPMethodSchema,
  DestinationPaginatedResultSchema,
  DestinationSchema,
  OperatorsSchema,
} from '../components'

const t = initTRPC.create()

export const destinationsRouter = t.router({
  getDestinations: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.array(v.pipe(v.string(), v.maxCodePoints(255))),
            ]),
            v.description('Filter by destination IDs'),
          ),
          name: v.pipe(
            v.union([
              v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
              OperatorsSchema,
              v.array(v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155))),
            ]),
            v.description('The destination name'),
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
            v.description('Date the destination was disabled'),
          ),
          url: v.pipe(
            v.union([v.pipe(v.string(), v.url()), v.array(v.pipe(v.string(), v.url()))]),
            v.description('HTTP endpoint of the destination'),
          ),
          cli_path: v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.partial(v.strictObject({ any: v.boolean(), all: v.boolean() })),
              v.array(v.pipe(v.string(), v.maxCodePoints(255))),
            ]),
            v.description('Path for the CLI destination'),
          ),
          order_by: v.pipe(
            v.union([
              v.literal('created_at'),
              v.pipe(v.array(v.literal('created_at')), v.length(2)),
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
    .output(DestinationPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDestinations: t.procedure
    .input(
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
    )
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDestinations: t.procedure
    .input(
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
    )
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestinationsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Destination ID')) }))
    .output(DestinationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDestinationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('Destination ID')),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
            v.description('Name for the destination'),
          ),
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
    )
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDestinationsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.strictObject({ id: v.pipe(v.string(), v.description('ID of the destination')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDestinationsIdDisable: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Destination ID')) }))
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDestinationsIdArchive: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Destination ID')) }))
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDestinationsIdEnable: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Destination ID')) }))
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDestinationsIdUnarchive: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Destination ID')) }))
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
