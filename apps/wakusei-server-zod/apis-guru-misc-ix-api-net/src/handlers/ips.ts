import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ examples: ['id1,id2,id3'] }),
        )
        .exactOptional(),
      managing_account: z.string().exactOptional(),
      consuming_account: z.string().exactOptional(),
      external_ref: z.string().exactOptional(),
      network_service: z.string().exactOptional(),
      network_service_config: z.string().exactOptional(),
      network_feature: z.string().exactOptional(),
      network_feature_config: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      fqdn: z.string().exactOptional(),
      prefix_length: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      valid_not_before: z.string().exactOptional(),
      valid_not_after: z.string().exactOptional(),
    }),
  )
  .output(z.array(IpAddressSchema))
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
  .input(z.object({ id: z.string().meta({ description: '' }) }))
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
  .input(z.object({ id: z.string().meta({ description: '' }) }))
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
  .input(z.object({ id: z.string().meta({ description: '' }) }))
  .output(IpAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
