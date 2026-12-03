import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
      'filter[connection_id]': z.string().exactOptional(),
      'filter[fqdn]': z
        .string()
        .meta({ examples: ['example.com'] })
        .exactOptional(),
      'filter[port]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [5060] })
        .exactOptional(),
      'filter[dns_record_type]': z
        .string()
        .meta({ examples: ['a'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(FqdnSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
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
  .output(z.object({ data: FqdnSchema.exactOptional() }))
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
  .input(z.object({ id: z.string().meta({ examples: ['1517907029795014409'] }) }))
  .output(z.object({ data: FqdnSchema.exactOptional() }))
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
  .input(z.object({ id: z.string().meta({ examples: ['1517907029795014409'] }) }))
  .output(z.object({ data: FqdnSchema.exactOptional() }))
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
    z.object({
      id: z.string().meta({ examples: ['1517907029795014409'] }),
      connection_id: z
        .string()
        .meta({ description: 'ID of the FQDN connection to which this IP should be attached.' })
        .exactOptional(),
      dns_record_type: z
        .string()
        .meta({
          description:
            "The DNS record type for the FQDN. For cases where a port is not set, the DNS record type must be 'srv'. For cases where a port is set, the DNS record type must be 'a'. If the DNS record type is 'a' and a port is not specified, 5060 will be used.",
          examples: ['a'],
        })
        .exactOptional(),
      fqdn: z
        .string()
        .meta({ description: 'FQDN represented by this resource.', examples: ['example.com'] })
        .exactOptional(),
      port: z
        .int()
        .nullable()
        .default(5060)
        .meta({ description: 'Port to use when connecting to this FQDN.', examples: [5060] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: FqdnSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
