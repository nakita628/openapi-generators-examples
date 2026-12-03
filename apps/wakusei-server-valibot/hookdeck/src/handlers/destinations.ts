import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DestinationAuthMethodConfigSchema,
  DestinationHTTPMethodSchema,
  DestinationPaginatedResultSchema,
  DestinationSchema,
  OperatorsSchema,
} from '../components'

export const getDestinations = os
  .route({
    method: 'GET',
    path: '/destinations',
    tags: ['Destinations'],
    summary: 'Get destinations',
    successDescription: 'List of destinations',
  })
  .input(
    v.object({
      id: v.optional(
        v.pipe(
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
          v.description('Filter by destination IDs'),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.union([
            v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
            OperatorsSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155))),
            ),
          ]),
          v.description('The destination name'),
        ),
      ),
      disabled: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Include disabled resources in the response'),
        ),
      ),
      disabled_at: v.optional(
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
          v.description('Date the destination was disabled'),
        ),
      ),
      url: v.optional(
        v.pipe(
          v.union([
            v.pipe(v.string(), v.url()),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.url())),
            ),
          ]),
          v.description('HTTP endpoint of the destination'),
        ),
      ),
      cli_path: v.optional(
        v.pipe(
          v.union([
            v.pipe(v.string(), v.maxCodePoints(255)),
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
              v.array(v.pipe(v.string(), v.maxCodePoints(255))),
            ),
          ]),
          v.description('Path for the CLI destination'),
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
  .output(DestinationPaginatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDestinations = os
  .route({
    method: 'POST',
    path: '/destinations',
    tags: ['Destinations'],
    summary: 'Create a destination',
    successDescription: 'A single destination',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDestinations = os
  .route({
    method: 'PUT',
    path: '/destinations',
    tags: ['Destinations'],
    summary: 'Update or create a destination',
    successDescription: 'A single destination',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestinationsId = os
  .route({
    method: 'GET',
    path: '/destinations/{id}',
    tags: ['Destinations'],
    summary: 'Get a destination',
    successDescription: 'A single destination',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('Destination ID')) }))
  .output(DestinationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDestinationsId = os
  .route({
    method: 'PUT',
    path: '/destinations/{id}',
    tags: ['Destinations'],
    summary: 'Update a destination',
    successDescription: 'A single destination',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDestinationsId = os
  .route({
    method: 'DELETE',
    path: '/destinations/{id}',
    tags: ['Destinations'],
    summary: 'Delete a destination',
    successDescription: 'A single destination',
  })
  .input(v.object({ id: v.string() }))
  .output(v.strictObject({ id: v.pipe(v.string(), v.description('ID of the destination')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDestinationsIdDisable = os
  .route({
    method: 'PUT',
    path: '/destinations/{id}/disable',
    tags: ['Destinations'],
    summary: 'Disable a destination',
    successDescription: 'A single destination',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('Destination ID')) }))
  .output(DestinationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDestinationsIdArchive = os
  .route({
    method: 'PUT',
    path: '/destinations/{id}/archive',
    tags: ['Destinations'],
    summary: 'Disable a destination',
    successDescription: 'A single destination',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('Destination ID')) }))
  .output(DestinationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDestinationsIdEnable = os
  .route({
    method: 'PUT',
    path: '/destinations/{id}/enable',
    tags: ['Destinations'],
    summary: 'Enable a destination',
    successDescription: 'A single destination',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('Destination ID')) }))
  .output(DestinationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDestinationsIdUnarchive = os
  .route({
    method: 'PUT',
    path: '/destinations/{id}/unarchive',
    tags: ['Destinations'],
    summary: 'Enable a destination',
    successDescription: 'A single destination',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('Destination ID')) }))
  .output(DestinationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
