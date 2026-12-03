import { os } from '@orpc/server'
import { type } from 'arktype'
import { PlanSchema } from '../components'

export const getPlans = os
  .route({
    method: 'GET',
    path: '/plans/',
    tags: ['Plan'],
    summary: 'Subscription plans',
    successDescription: 'Plan list',
  })
  .output(type(PlanSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
