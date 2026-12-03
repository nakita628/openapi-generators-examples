import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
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
  .input(z.object({ storage_policy_id: z.string() }))
  .output(StoragePolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
