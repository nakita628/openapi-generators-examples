import { os } from '@orpc/server'
import * as v from 'valibot'
import { QuotaSchema } from '../components'

export const getQuotaEntity = os
  .route({
    method: 'GET',
    path: '/quota/{entity}',
    tags: ['quotas'],
    summary: 'Retrieve Resource Quota',
    successDescription: '200',
  })
  .input(v.object({ entity: v.string() }))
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
  .output(v.partial(v.object({ quotas: v.array(QuotaSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
