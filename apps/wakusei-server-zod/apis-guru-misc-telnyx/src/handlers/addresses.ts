import { os } from '@orpc/server'
import * as z from 'zod'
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
      'filter[customer_reference][eq]': z.string().exactOptional(),
      'filter[customer_reference][contains]': z.string().exactOptional(),
      'filter[used_as_emergency]': z.string().default('null').exactOptional(),
      'filter[street_address][contains]': z.string().default('null').exactOptional(),
      'filter[address_book][eq]': z.string().default('null').exactOptional(),
      sort: z
        .enum(['created_at', 'first_name', 'last_name', 'business_name', 'street_address'])
        .default('created_at')
        .meta({ examples: ['street_address'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(AddressSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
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
  .output(z.object({ data: AddressSchema.exactOptional() }))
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
  .output(z.object({ data: ValidateAddressResultSchema.exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: AddressSchema.exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: AddressSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
