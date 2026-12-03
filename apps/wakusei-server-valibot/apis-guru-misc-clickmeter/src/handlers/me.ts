import { os } from '@orpc/server'
import { ApiCoreDtoAccountingPlanSchema, ApiCoreDtoAccountingUserSchema } from '../components'

export const getMe = os
  .route({ method: 'GET', path: '/me', tags: ['Me'], summary: 'Retrieve current account data' })
  .output(ApiCoreDtoAccountingUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMePlan = os
  .route({
    method: 'GET',
    path: '/me/plan',
    tags: ['Me'],
    summary: 'Retrieve current account plan',
  })
  .output(ApiCoreDtoAccountingPlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
