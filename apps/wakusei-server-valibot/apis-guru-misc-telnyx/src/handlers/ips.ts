import { os } from '@orpc/server'
import * as v from 'valibot'
import { CreateIpRequestSchema, IpSchema } from '../components'

export const getIps = os
  .route({
    method: 'GET',
    path: '/ips',
    tags: ['IPs'],
    summary: 'List Ips',
    description: 'Get all IPs belonging to the user that match the given filters.',
    successDescription: 'Successful response with a list of IPs.',
  })
  .input(
    v.object({
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      'filter[connection_id]': v.optional(v.string()),
      'filter[ip_address]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['192.168.0.0'] })),
      ),
      'filter[port]': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [5060] }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(IpSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIps = os
  .route({
    method: 'POST',
    path: '/ips',
    tags: ['IPs'],
    summary: 'Create an Ip',
    description: 'Create a new IP object.',
    successStatus: 201,
    successDescription: 'Successful response with details about an IP.',
  })
  .input(CreateIpRequestSchema)
  .output(v.partial(v.object({ data: IpSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpsId = os
  .route({
    method: 'GET',
    path: '/ips/{id}',
    tags: ['IPs'],
    summary: 'Retrieve an Ip',
    description: 'Return the details regarding a specific IP.',
    successDescription: 'Successful response with details about an IP.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ data: IpSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpsId = os
  .route({
    method: 'DELETE',
    path: '/ips/{id}',
    tags: ['IPs'],
    summary: 'Delete an Ip',
    description: 'Delete an IP.',
    successDescription: 'Successful response with details about an IP.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ data: IpSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpsId = os
  .route({
    method: 'PATCH',
    path: '/ips/{id}',
    tags: ['IPs'],
    summary: 'Update an Ip',
    description: 'Update the details of a specific IP.',
    successDescription: 'Successful response with details about an IP.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      ),
      connection_id: v.optional(
        v.pipe(
          v.string(),
          v.description('ID of the IP Connection to which this IP should be attached.'),
        ),
      ),
      ip_address: v.pipe(
        v.string(),
        v.description('IP adddress represented by this resource.'),
        v.metadata({ examples: ['192.168.0.0'] }),
      ),
      port: v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 5060),
          v.description('Port to use when connecting to this IP.'),
          v.metadata({ examples: [5060] }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: IpSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
