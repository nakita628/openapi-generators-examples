import { os } from '@orpc/server'
import * as v from 'valibot'
import { PlanSchema, PlansSchema } from '../components'

export const getPlans = os
  .route({ method: 'GET', path: '/plans', successDescription: '200 response' })
  .input(
    v.object({
      owner: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(v.string()),
    }),
  )
  .output(PlansSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlansPlanId = os
  .route({ method: 'GET', path: '/plans/{planId}', successDescription: '200 response' })
  .input(v.object({ planId: v.string() }))
  .output(PlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
