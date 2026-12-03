import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        domains: 'string[]',
        operation: "'whois' | 'check'",
        'options?': type({ 'format?': "'raw' | 'formatted' | 'json'" }),
      }),
    )
    .output(BatchSchema),
  getBatchId: oc
    .route({ method: 'GET', path: '/batch/{id}', description: 'Get batch' })
    .input(type({ id: type('string') }))
    .output(BatchSchema),
  deleteBatchId: oc
    .route({ method: 'DELETE', path: '/batch/{id}', description: 'Delete batch' })
    .input(type({ id: type('string') })),
  getDb: oc
    .route({ method: 'GET', path: '/db', description: 'Query domain database' })
    .input(type({ query: type('string') }))
    .output(type({})),
  getDomainsDomainCheck: oc
    .route({
      method: 'GET',
      path: '/domains/{domain}/check',
      description: 'Check domain availability',
    })
    .input(type({ domain: type('string') }))
    .output(type({ 'isAvailable?': 'boolean' })),
  getDomainsDomainRank: oc
    .route({
      method: 'GET',
      path: '/domains/{domain}/rank',
      description: 'Check domain rank (authority).',
    })
    .input(type({ domain: type('string') }))
    .output(type({ 'rank?': 'number' })),
  getDomainsDomainWhois: oc
    .route({
      method: 'GET',
      path: '/domains/{domain}/whois',
      description: 'WHOIS query for a domain',
    })
    .input(type({ domain: type('string'), 'format?': type("'raw' | 'formatted' | 'json'") })),
}
