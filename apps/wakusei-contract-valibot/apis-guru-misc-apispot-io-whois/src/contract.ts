import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { ArrayOfBatchSchema, BatchSchema } from './components'

export const contract = {
  getBatch: oc
    .route({ method: 'GET', path: '/batch', description: 'Get your batches' })
    .output(ArrayOfBatchSchema),
  postBatch: oc
    .route({
      method: 'POST',
      path: '/batch',
      description:
        'Create batch. Batch is then being processed until all provided items have been completed. At any time it can be `get` to provide current status with results optionally.',
    })
    .input(
      v.object({
        domains: v.pipe(
          v.array(v.string()),
          v.metadata({ examples: [['foo.com', 'foo.net', 'foo.io']] }),
        ),
        operation: v.picklist(['whois', 'check']),
        options: v.optional(
          v.partial(v.object({ format: v.picklist(['raw', 'formatted', 'json']) })),
        ),
      }),
    )
    .output(BatchSchema),
  getBatchId: oc
    .route({ method: 'GET', path: '/batch/{id}', description: 'Get batch' })
    .input(v.object({ id: v.string() }))
    .output(BatchSchema),
  deleteBatchId: oc
    .route({ method: 'DELETE', path: '/batch/{id}', description: 'Delete batch' })
    .input(v.object({ id: v.string() })),
  getDb: oc
    .route({ method: 'GET', path: '/db', description: 'Query domain database' })
    .input(v.object({ query: v.string() }))
    .output(v.object({})),
  getDomainsDomainCheck: oc
    .route({
      method: 'GET',
      path: '/domains/{domain}/check',
      description: 'Check domain availability',
    })
    .input(v.object({ domain: v.string() }))
    .output(v.partial(v.object({ isAvailable: v.boolean() }))),
  getDomainsDomainRank: oc
    .route({
      method: 'GET',
      path: '/domains/{domain}/rank',
      description: 'Check domain rank (authority).',
    })
    .input(v.object({ domain: v.string() }))
    .output(v.partial(v.object({ rank: v.number() }))),
  getDomainsDomainWhois: oc
    .route({
      method: 'GET',
      path: '/domains/{domain}/whois',
      description: 'WHOIS query for a domain',
    })
    .input(
      v.object({
        domain: v.string(),
        format: v.optional(v.picklist(['raw', 'formatted', 'json'])),
      }),
    ),
}
