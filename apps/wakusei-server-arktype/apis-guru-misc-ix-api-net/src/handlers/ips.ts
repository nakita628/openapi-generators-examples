import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'managing_account?': type('string'),
      'consuming_account?': type('string'),
      'external_ref?': type('string'),
      'network_service?': type('string'),
      'network_service_config?': type('string'),
      'network_feature?': type('string'),
      'network_feature_config?': type('string'),
      'version?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fqdn?': type('string'),
      'prefix_length?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'valid_not_before?': type('string'),
      'valid_not_after?': type('string'),
    }),
  )
  .output(type(IpAddressSchema).array())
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
  .input(type({ id: type('string').describe('') }))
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
  .input(type({ id: type('string').describe('') }))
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
  .input(type({ id: type('string').describe('') }))
  .output(IpAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
