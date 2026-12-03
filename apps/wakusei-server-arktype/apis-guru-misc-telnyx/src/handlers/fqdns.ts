import { os } from '@orpc/server'
import { type } from 'arktype'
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
      'filter[fqdn]?': type('string'),
      'filter[port]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter[dns_record_type]?': type('string'),
    }),
  )
  .output(type({ 'data?': type(FqdnSchema).array(), 'meta?': PaginationMetaSchema }))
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
  .output(type({ 'data?': FqdnSchema }))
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
  .input(type({ id: type('string') }))
  .output(type({ 'data?': FqdnSchema }))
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
  .input(type({ id: type('string') }))
  .output(type({ 'data?': FqdnSchema }))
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
    type({
      id: type('string'),
      'connection_id?': type('string').describe(
        'ID of the FQDN connection to which this IP should be attached.',
      ),
      'dns_record_type?': type('string').describe(
        "The DNS record type for the FQDN. For cases where a port is not set, the DNS record type must be 'srv'. For cases where a port is set, the DNS record type must be 'a'. If the DNS record type is 'a' and a port is not specified, 5060 will be used.",
      ),
      'fqdn?': type('string').describe('FQDN represented by this resource.'),
      'port?': type('number.integer | null').describe('Port to use when connecting to this FQDN.'),
    }),
  )
  .output(type({ 'data?': FqdnSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
