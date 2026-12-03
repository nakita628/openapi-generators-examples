import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'filter[connection_id]?': type('string'),
      'filter[ip_address]?': type('string'),
      'filter[port]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': type(IpSchema).array() }))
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
  .output(type({ 'data?': IpSchema }))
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
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'data?': IpSchema }))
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
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'data?': IpSchema }))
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
    type({
      id: type('string.uuid'),
      'connection_id?': type('string').describe(
        'ID of the IP Connection to which this IP should be attached.',
      ),
      ip_address: type('string').describe('IP adddress represented by this resource.'),
      'port?': type('number.integer').describe('Port to use when connecting to this IP.'),
    }),
  )
  .output(type({ 'data?': IpSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
