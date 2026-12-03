import { os } from '@orpc/server'
import * as v from 'valibot'
import { PlanSchema } from '../components'

export const getPlans = os
  .route({
    method: 'GET',
    path: '/plans/',
    tags: ['Plan'],
    summary: 'Subscription plans',
    successDescription: 'Plan list',
  })
  .output(v.array(PlanSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
