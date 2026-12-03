import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AddressCreateSchema,
  AddressSchema,
  PaginationMetaSchema,
  ValidateAddressRequestSchema,
  ValidateAddressResultSchema,
} from '../components'

export const getAddresses = os
  .route({
    method: 'GET',
    path: '/addresses',
    tags: ['Addresses'],
    summary: 'List all addresses',
    description: 'Returns a list of your addresses.',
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
      'filter[customer_reference][eq]?': type('string'),
      'filter[customer_reference][contains]?': type('string'),
      'filter[used_as_emergency]?': type('string'),
      'filter[street_address][contains]?': type('string'),
      'filter[address_book][eq]?': type('string'),
      'sort?': type(
        "'created_at' | 'first_name' | 'last_name' | 'business_name' | 'street_address'",
      ),
    }),
  )
  .output(type({ 'data?': type(AddressSchema).array(), 'meta?': PaginationMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAddresses = os
  .route({
    method: 'POST',
    path: '/addresses',
    tags: ['Addresses'],
    summary: 'Creates an address',
    description: 'Creates an address.',
    successDescription: 'Successful response',
  })
  .input(AddressCreateSchema)
  .output(type({ 'data?': AddressSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAddressesActionsValidate = os
  .route({
    method: 'POST',
    path: '/addresses/actions/validate',
    tags: ['Addresses'],
    summary: 'Validate an address',
    description: 'Validates an address for emergency services.',
    successDescription: 'Action response',
  })
  .input(ValidateAddressRequestSchema)
  .output(type({ 'data?': ValidateAddressResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAddressesId = os
  .route({
    method: 'GET',
    path: '/addresses/{id}',
    tags: ['Addresses'],
    summary: 'Retrieve an address',
    description: 'Retrieves the details of an existing address.',
    successDescription: 'Successful response',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': AddressSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAddressesId = os
  .route({
    method: 'DELETE',
    path: '/addresses/{id}',
    tags: ['Addresses'],
    summary: 'Deletes an address',
    description: 'Deletes an existing address.',
    successDescription: 'Successful response',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': AddressSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
