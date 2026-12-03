import { os } from '@orpc/server'
import * as v from 'valibot'
import { IpAddressRequestSchema, IpAddressSchema } from '../components'

export const getIps = os
  .route({
    method: 'GET',
    path: '/ips',
    tags: ['ips'],
    description: 'List all ip addresses (and prefixes).',
    successDescription: 'List of: IP-Address',
  })
  .input(
    v.object({
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: ['id1,id2,id3'] }),
        ),
      ),
      managing_account: v.optional(v.string()),
      consuming_account: v.optional(v.string()),
      external_ref: v.optional(v.string()),
      network_service: v.optional(v.string()),
      network_service_config: v.optional(v.string()),
      network_feature: v.optional(v.string()),
      network_feature_config: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      fqdn: v.optional(v.string()),
      prefix_length: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      valid_not_before: v.optional(v.string()),
      valid_not_after: v.optional(v.string()),
    }),
  )
  .output(v.array(IpAddressSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIps = os
  .route({
    method: 'POST',
    path: '/ips',
    tags: ['ips'],
    description: 'Add an ip host address or network prefix.',
    successStatus: 201,
    successDescription: 'IP-Address',
  })
  .input(IpAddressRequestSchema)
  .output(IpAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpsId = os
  .route({
    method: 'GET',
    path: '/ips/{id}',
    tags: ['ips'],
    description: "Get a single ip addresses by it's id.",
    successDescription: 'IP-Address',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
  .output(IpAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpsId = os
  .route({
    method: 'PUT',
    path: '/ips/{id}',
    tags: ['ips'],
    description:
      'Update an ip address object.\n\nYou can only update\nIP addresses within your current scope. Not all\naddresses you can read you can update.\n\nIf the ip address was allocated for you, you might\nnot be able to change anything but the `fqdn`.',
    successDescription: 'IP-Address',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
  .output(IpAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpsId = os
  .route({
    method: 'PATCH',
    path: '/ips/{id}',
    tags: ['ips'],
    description:
      "Update parts of an ip address.\n\n\nAs with the `PUT` opertaion, IP addresses, where you\ndon't have update rights, will yield a `resource access denied`\nerror when attempting an update.\n\nIf the ip address was allocated for you, you might\nnot be able to change anything but the `fqdn`.",
    successDescription: 'IP-Address',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
  .output(IpAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
