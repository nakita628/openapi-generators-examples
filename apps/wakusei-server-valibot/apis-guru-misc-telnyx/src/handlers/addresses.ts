import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      'filter[customer_reference][eq]': v.optional(v.string()),
      'filter[customer_reference][contains]': v.optional(v.string()),
      'filter[used_as_emergency]': v.optional(v.optional(v.string(), 'null')),
      'filter[street_address][contains]': v.optional(v.optional(v.string(), 'null')),
      'filter[address_book][eq]': v.optional(v.optional(v.string(), 'null')),
      sort: v.optional(
        v.pipe(
          v.optional(
            v.picklist([
              'created_at',
              'first_name',
              'last_name',
              'business_name',
              'street_address',
            ]),
            'created_at',
          ),
          v.metadata({ examples: ['street_address'] }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(AddressSchema), meta: PaginationMetaSchema })))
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
  .output(v.partial(v.object({ data: AddressSchema })))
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
  .output(v.partial(v.object({ data: ValidateAddressResultSchema })))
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
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: AddressSchema })))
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
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: AddressSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
