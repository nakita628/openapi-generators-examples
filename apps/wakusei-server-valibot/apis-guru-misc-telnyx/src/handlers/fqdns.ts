import { os } from '@orpc/server'
import * as v from 'valibot'
import { CreateFqdnRequestSchema, FqdnSchema, PaginationMetaSchema } from '../components'

export const getFqdns = os
  .route({
    method: 'GET',
    path: '/fqdns',
    tags: ['FQDNs'],
    summary: 'List FQDNs',
    description: 'Get all FQDNs belonging to the user that match the given filters.',
    successDescription: 'Successful response with a list of FQDN connections.',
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
      'filter[fqdn]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['example.com'] }))),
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
      'filter[dns_record_type]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['a'] }))),
    }),
  )
  .output(v.partial(v.object({ data: v.array(FqdnSchema), meta: PaginationMetaSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFqdns = os
  .route({
    method: 'POST',
    path: '/fqdns',
    tags: ['FQDNs'],
    summary: 'Create an FQDN',
    description: 'Create a new FQDN object.',
    successStatus: 201,
    successDescription: 'Successful response with details about an FQDN connection.',
  })
  .input(CreateFqdnRequestSchema)
  .output(v.partial(v.object({ data: FqdnSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFqdnsId = os
  .route({
    method: 'GET',
    path: '/fqdns/{id}',
    tags: ['FQDNs'],
    summary: 'Retrieve an FQDN',
    description: 'Return the details regarding a specific FQDN.',
    successDescription: 'Successful response with details about an FQDN connection.',
  })
  .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1517907029795014409'] })) }))
  .output(v.partial(v.object({ data: FqdnSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFqdnsId = os
  .route({
    method: 'DELETE',
    path: '/fqdns/{id}',
    tags: ['FQDNs'],
    summary: 'Delete an FQDN',
    description: 'Delete an FQDN.',
    successDescription: 'Successful response with details about an FQDN connection.',
  })
  .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1517907029795014409'] })) }))
  .output(v.partial(v.object({ data: FqdnSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFqdnsId = os
  .route({
    method: 'PATCH',
    path: '/fqdns/{id}',
    tags: ['FQDNs'],
    summary: 'Update an FQDN',
    description: 'Update the details of a specific FQDN.',
    successDescription: 'Successful response with details about an FQDN connection.',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['1517907029795014409'] })),
      connection_id: v.optional(
        v.pipe(
          v.string(),
          v.description('ID of the FQDN connection to which this IP should be attached.'),
        ),
      ),
      dns_record_type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The DNS record type for the FQDN. For cases where a port is not set, the DNS record type must be 'srv'. For cases where a port is set, the DNS record type must be 'a'. If the DNS record type is 'a' and a port is not specified, 5060 will be used.",
          ),
          v.metadata({ examples: ['a'] }),
        ),
      ),
      fqdn: v.optional(
        v.pipe(
          v.string(),
          v.description('FQDN represented by this resource.'),
          v.metadata({ examples: ['example.com'] }),
        ),
      ),
      port: v.optional(
        v.pipe(
          v.optional(v.nullable(v.pipe(v.number(), v.integer())), 5060),
          v.description('Port to use when connecting to this FQDN.'),
          v.metadata({ examples: [5060] }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: FqdnSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
