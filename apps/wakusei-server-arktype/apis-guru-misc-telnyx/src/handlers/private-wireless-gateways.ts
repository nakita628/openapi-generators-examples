import { os } from '@orpc/server'
import { type } from 'arktype'
import { PaginationMetaSchema, PrivateWirelessGatewaySchema } from '../components'

export const getPrivateWirelessGateways = os
  .route({
    method: 'GET',
    path: '/private_wireless_gateways',
    tags: ['Private Wireless Gateways'],
    summary: 'Get all Private Wireless Gateways',
    description: 'Get all Private Wireless Gateways belonging to the user.',
    successDescription: 'Successful response',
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
      'filter[name]?': type('string'),
      'filter[ip_range]?': type('string'),
      'filter[region_code]?': type('string'),
      'filter[created_at]?': type('string'),
      'filter[updated_at]?': type('string'),
    }),
  )
  .output(
    type({ 'data?': type(PrivateWirelessGatewaySchema).array(), 'meta?': PaginationMetaSchema }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrivateWirelessGateways = os
  .route({
    method: 'POST',
    path: '/private_wireless_gateways',
    tags: ['Private Wireless Gateways'],
    summary: 'Create a Private Wireless Gateway',
    description:
      'Asynchronously create a Private Wireless Gateway for SIM cards for a previously created network.',
    successStatus: 202,
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string').describe('The private wireless gateway name.'),
      network_id: type('string.uuid').describe(
        'The identification of the related network resource.',
      ),
    }),
  )
  .output(type({ 'data?': PrivateWirelessGatewaySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrivateWirelessGatewaysId = os
  .route({
    method: 'GET',
    path: '/private_wireless_gateways/{id}',
    tags: ['Private Wireless Gateways'],
    summary: 'Get a Private Wireless Gateway',
    description: 'Retrieve information about a Private Wireless Gateway.',
    successDescription: 'Successful response',
  })
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'data?': PrivateWirelessGatewaySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePrivateWirelessGatewaysId = os
  .route({
    method: 'DELETE',
    path: '/private_wireless_gateways/{id}',
    tags: ['Private Wireless Gateways'],
    summary: 'Delete a Private Wireless Gateway',
    description: 'Deletes the Private Wireless Gateway.',
    successDescription: 'Successful response',
  })
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'data?': PrivateWirelessGatewaySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
