import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AddAddressRequestSchema,
  AddKeyResponseSchema,
  GetAllAddressesResponseSchema,
  GetAllKeysResponseSchema,
  KeySchema,
} from '../components'

export const getAddresses = os
  .route({
    method: 'GET',
    path: '/addresses',
    tags: ['addresses'],
    summary: 'Get all addresses you have access to',
    successDescription: 'successful operation',
  })
  .output(GetAllAddressesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAddresses = os
  .route({
    method: 'POST',
    path: '/addresses',
    tags: ['addresses'],
    summary: 'Claim a new Mailscript address',
    successDescription: 'successful operation',
  })
  .input(AddAddressRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAddressesAddress = os
  .route({
    method: 'DELETE',
    path: '/addresses/{address}',
    tags: ['addresses'],
    summary: 'Delete a mailscript address',
    successStatus: 204,
    successDescription: 'successful delete operation',
  })
  .input(type({ address: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAddressesAddressKeys = os
  .route({
    method: 'GET',
    path: '/addresses/{address}/keys',
    tags: ['keys'],
    summary: 'List address keys',
    successDescription: 'successful operation',
  })
  .input(type({ address: type('string') }))
  .output(GetAllKeysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAddressesAddressKeys = os
  .route({
    method: 'POST',
    path: '/addresses/{address}/keys',
    tags: ['keys'],
    summary: 'Add address key',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    type({
      address: type('string'),
      name: type('string'),
      read: type('boolean'),
      write: type('boolean'),
    }),
  )
  .output(AddKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAddressesAddressKeysKey = os
  .route({
    method: 'GET',
    path: '/addresses/{address}/keys/{key}',
    tags: ['keys'],
    summary: 'Get address key',
    successDescription: 'successful operation',
  })
  .input(type({ address: type('string'), key: type('string') }))
  .output(KeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAddressesAddressKeysKey = os
  .route({
    method: 'PUT',
    path: '/addresses/{address}/keys/{key}',
    tags: ['keys'],
    summary: 'Update an address key',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      address: type('string'),
      key: type('string'),
      name: type('string'),
      read: type('boolean'),
      write: type('boolean'),
    }),
  )
  .output(KeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAddressesAddressKeysKey = os
  .route({
    method: 'DELETE',
    path: '/addresses/{address}/keys/{key}',
    tags: ['keys'],
    summary: 'Delete address key',
    successStatus: 204,
    successDescription: 'Successful delete operation',
  })
  .input(type({ address: type('string'), key: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
