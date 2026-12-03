import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        domains: z.array(z.string()).meta({ examples: [['foo.com', 'foo.net', 'foo.io']] }),
        operation: z.enum(['whois', 'check']),
        options: z
          .object({ format: z.enum(['raw', 'formatted', 'json']).exactOptional() })
          .exactOptional(),
      }),
    )
    .output(BatchSchema),
  getBatchId: oc
    .route({ method: 'GET', path: '/batch/{id}', description: 'Get batch' })
    .input(z.object({ id: z.string() }))
    .output(BatchSchema),
  deleteBatchId: oc
    .route({ method: 'DELETE', path: '/batch/{id}', description: 'Delete batch' })
    .input(z.object({ id: z.string() })),
  getDb: oc
    .route({ method: 'GET', path: '/db', description: 'Query domain database' })
    .input(z.object({ query: z.string() }))
    .output(z.object({})),
  getDomainsDomainCheck: oc
    .route({
      method: 'GET',
      path: '/domains/{domain}/check',
      description: 'Check domain availability',
    })
    .input(z.object({ domain: z.string() }))
    .output(z.object({ isAvailable: z.boolean().exactOptional() })),
  getDomainsDomainRank: oc
    .route({
      method: 'GET',
      path: '/domains/{domain}/rank',
      description: 'Check domain rank (authority).',
    })
    .input(z.object({ domain: z.string() }))
    .output(z.object({ rank: z.number().exactOptional() })),
  getDomainsDomainWhois: oc
    .route({
      method: 'GET',
      path: '/domains/{domain}/whois',
      description: 'WHOIS query for a domain',
    })
    .input(
      z.object({
        domain: z.string(),
        format: z.enum(['raw', 'formatted', 'json']).exactOptional(),
      }),
    ),
}
