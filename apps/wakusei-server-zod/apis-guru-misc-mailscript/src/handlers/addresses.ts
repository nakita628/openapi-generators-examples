import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ address: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAddressesAddressKeys = os
  .route({
    method: 'GET',
    path: '/addresses/{address}/keys',
    tags: ['keys'],
    summary: 'List address keys',
    successDescription: 'successful operation',
  })
  .input(z.object({ address: z.string() }))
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
  .input(z.object({ address: z.string(), name: z.string(), read: z.boolean(), write: z.boolean() }))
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
  .input(z.object({ address: z.string(), key: z.string() }))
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
    z.object({
      address: z.string(),
      key: z.string(),
      name: z.string(),
      read: z.boolean(),
      write: z.boolean(),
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
  .input(z.object({ address: z.string(), key: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
