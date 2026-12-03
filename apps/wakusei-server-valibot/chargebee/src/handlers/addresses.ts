import { os } from '@orpc/server'
import * as v from 'valibot'
import { AddressSchema } from '../components'

export const getAddresses = os
  .route({
    method: 'GET',
    path: '/addresses',
    tags: ['addresses'],
    summary: 'Retrieve an address',
    description: 'Retrieves an address resource for a subscription and the specified label.\n',
  })
  .input(
    v.object({
      subscription_id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.metadata({ examples: [null], deprecated: false }),
      ),
      label: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.metadata({ examples: [null], deprecated: false }),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        address: v.pipe(AddressSchema, v.description('Resource object representing address\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAddresses = os
  .route({
    method: 'POST',
    path: '/addresses',
    tags: ['addresses'],
    summary: 'Update an address',
    description:
      'Adds or replaces the address for a subscription. If an address is already present for the specified label, it will be replaced otherwise new address is added with that label.\n',
  })
  .output(
    v.pipe(
      v.object({
        address: v.pipe(AddressSchema, v.description('Resource object representing address\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
