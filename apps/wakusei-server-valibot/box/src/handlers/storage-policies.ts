import { os } from '@orpc/server'
import * as v from 'valibot'
import { StoragePoliciesSchema, StoragePolicySchema } from '../components'

export const getStoragePolicies = os
  .route({
    method: 'GET',
    path: '/storage_policies',
    tags: ['Standard and Zones Storage Policies'],
    summary: 'List storage policies',
    description: 'Fetches all the storage policies in the enterprise.',
    successDescription: 'Returns a collection of storage policies.',
  })
  .input(
    v.object({
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      marker: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
    }),
  )
  .output(StoragePoliciesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoragePoliciesStoragePolicyId = os
  .route({
    method: 'GET',
    path: '/storage_policies/{storage_policy_id}',
    tags: ['Standard and Zones Storage Policies'],
    summary: 'Get storage policy',
    description: 'Fetches a specific storage policy.',
    successDescription: 'Returns a storage policy object.',
  })
  .input(v.object({ storage_policy_id: v.string() }))
  .output(StoragePolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
