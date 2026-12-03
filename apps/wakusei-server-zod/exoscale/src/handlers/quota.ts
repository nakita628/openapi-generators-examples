import { os } from '@orpc/server'
import * as z from 'zod'
import { QuotaSchema } from '../components'

export const getQuotaEntity = os
  .route({
    method: 'GET',
    path: '/quota/{entity}',
    tags: ['quotas'],
    summary: 'Retrieve Resource Quota',
    successDescription: '200',
  })
  .input(z.object({ entity: z.string() }))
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
  .output(z.object({ quotas: z.array(QuotaSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
