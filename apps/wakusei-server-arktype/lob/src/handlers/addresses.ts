import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AddressDeletionSchema,
  AddressEditableSchema,
  AddressSchema,
  AdrIdSchema,
  DateFilterSchema,
  ListSchema,
  MetadataSchema,
} from '../components'

export const getAddresses = os
  .route({
    method: 'GET',
    path: '/addresses',
    tags: ['Addresses'],
    summary: 'List',
    description:
      'Returns a list of your addresses. The addresses are returned sorted by creation date, with the most recently created addresses appearing first.',
    successDescription:
      'A dictionary with a data property that contains an array of up to `limit` addresses. Each entry in the array is a separate address object. The previous and next page of address entries can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more addresses are available beyond the current set of returned results, the `next_url` field will be empty.',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'before/after?': type(
        type({
          'before?': type('string').describe(
            'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
          ),
          'after?': type('string').describe(
            'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
          ),
        }),
      ).and('unknown | unknown'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'date_created?': DateFilterSchema,
      'metadata?': MetadataSchema,
    }),
  )
  .output(
    type(ListSchema).and(
      type({ 'data?': type(AddressSchema).array().describe('list of addresses') }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAddresses = os
  .route({
    method: 'POST',
    path: '/addresses',
    tags: ['Addresses'],
    summary: 'Create',
    description: 'Creates a new address given information',
    successDescription: 'Echos the writable fields of a newly created address object.',
  })
  .input(AddressEditableSchema)
  .output(AddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAddressesAdrId = os
  .route({
    method: 'GET',
    path: '/addresses/{adr_id}',
    tags: ['Addresses'],
    summary: 'Retrieve',
    description:
      'Retrieves the details of an existing address. You need only supply the unique identifier that was returned upon address creation.',
    successDescription: 'Returns an address object if a valid identifier was provided.',
  })
  .input(type({ adr_id: AdrIdSchema }))
  .output(AddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAddressesAdrId = os
  .route({
    method: 'DELETE',
    path: '/addresses/{adr_id}',
    tags: ['Addresses'],
    summary: 'Delete',
    description:
      'Deletes the details of an existing address. You need only supply the unique identifier that was returned upon address creation.',
    successDescription: 'Deleted',
  })
  .input(type({ adr_id: AdrIdSchema }))
  .output(AddressDeletionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
