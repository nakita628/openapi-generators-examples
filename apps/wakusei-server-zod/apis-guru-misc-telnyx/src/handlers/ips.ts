import { os } from '@orpc/server'
import * as z from 'zod'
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
      'filter[ip_address]': z
        .string()
        .meta({ examples: ['192.168.0.0'] })
        .exactOptional(),
      'filter[port]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [5060] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(IpSchema).exactOptional() }))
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
  .output(z.object({ data: IpSchema.exactOptional() }))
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
  .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
  .output(z.object({ data: IpSchema.exactOptional() }))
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
  .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
  .output(z.object({ data: IpSchema.exactOptional() }))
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
    z.object({
      id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      connection_id: z
        .string()
        .meta({ description: 'ID of the IP Connection to which this IP should be attached.' })
        .exactOptional(),
      ip_address: z
        .string()
        .meta({
          description: 'IP adddress represented by this resource.',
          examples: ['192.168.0.0'],
        }),
      port: z
        .int()
        .default(5060)
        .meta({ description: 'Port to use when connecting to this IP.', examples: [5060] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: IpSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
