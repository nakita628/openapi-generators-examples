import { os } from '@orpc/server'
import { type } from 'arktype'
import { QuotaSchema } from '../components'

export const getQuotaEntity = os
  .route({
    method: 'GET',
    path: '/quota/{entity}',
    tags: ['quotas'],
    summary: 'Retrieve Resource Quota',
    successDescription: '200',
  })
  .input(type({ entity: type('string') }))
  .output(QuotaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuota = os
  .route({
    method: 'GET',
    path: '/quota',
    tags: ['quotas', 'ccm'],
    summary: 'List Organization Quotas',
    successDescription: '200',
  })
  .output(type({ 'quotas?': type(QuotaSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
