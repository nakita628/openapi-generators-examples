import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
      ),
      'before/after': v.optional(
        v.intersect([
          v.partial(
            v.object({
              before: v.pipe(
                v.string(),
                v.description(
                  'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                ),
              ),
              after: v.pipe(
                v.string(),
                v.description(
                  'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                ),
              ),
            }),
          ),
          v.union([v.any(), v.any()]),
        ]),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      date_created: v.optional(DateFilterSchema),
      metadata: v.optional(MetadataSchema),
    }),
  )
  .output(
    v.intersect([
      ListSchema,
      v.partial(
        v.object({ data: v.pipe(v.array(AddressSchema), v.description('list of addresses')) }),
      ),
    ]),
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
  .input(v.object({ adr_id: AdrIdSchema }))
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
  .input(v.object({ adr_id: AdrIdSchema }))
  .output(AddressDeletionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
