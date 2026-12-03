import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
  .input(type({ storage_policy_id: type('string') }))
  .output(StoragePolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
