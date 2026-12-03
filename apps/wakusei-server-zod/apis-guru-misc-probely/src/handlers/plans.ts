import { os } from '@orpc/server'
import * as z from 'zod'
import { PlanSchema } from '../components'

export const getPlans = os
  .route({
    method: 'GET',
    path: '/plans/',
    tags: ['Plan'],
    summary: 'Subscription plans',
    successDescription: 'Plan list',
  })
  .output(z.array(PlanSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
