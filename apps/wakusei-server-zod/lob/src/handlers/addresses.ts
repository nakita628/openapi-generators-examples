import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [10] })
        .exactOptional(),
      'before/after': z
        .intersection(
          z.object({
            before: z
              .string()
              .meta({
                description:
                  'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
              })
              .exactOptional(),
            after: z
              .string()
              .meta({
                description:
                  'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
              })
              .exactOptional(),
          }),
          z.union([z.any(), z.any()]),
        )
        .exactOptional(),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      date_created: DateFilterSchema.exactOptional(),
      metadata: MetadataSchema.exactOptional(),
    }),
  )
  .output(
    z.intersection(
      ListSchema,
      z.object({
        data: z.array(AddressSchema).meta({ description: 'list of addresses' }).exactOptional(),
      }),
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
  .input(z.object({ adr_id: AdrIdSchema }))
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
  .input(z.object({ adr_id: AdrIdSchema }))
  .output(AddressDeletionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
