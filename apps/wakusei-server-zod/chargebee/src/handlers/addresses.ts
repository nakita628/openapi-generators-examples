import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      subscription_id: z
        .string()
        .max(50)
        .meta({ examples: [null], deprecated: false }),
      label: z
        .string()
        .max(50)
        .meta({ examples: [null], deprecated: false }),
    }),
  )
  .output(
    z
      .object({
        address: AddressSchema.meta({ description: 'Resource object representing address\n' }),
      })
      .meta({ examples: [null] }),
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
    z
      .object({
        address: AddressSchema.meta({ description: 'Resource object representing address\n' }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
