import { os } from '@orpc/server'
import { type } from 'arktype'
import { PlanSchema, PlansSchema } from '../components'

export const getPlans = os
  .route({ method: 'GET', path: '/plans', successDescription: '200 response' })
  .input(
    type({ 'owner?': type('string'), 'nextToken?': type('string'), 'maxResults?': type('string') }),
  )
  .output(PlansSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlansPlanId = os
  .route({ method: 'GET', path: '/plans/{planId}', successDescription: '200 response' })
  .input(type({ planId: type('string') }))
  .output(PlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
