import { os } from '@orpc/server'
import * as z from 'zod'
import { PlanSchema, PlansSchema } from '../components'

export const getPlans = os
  .route({ method: 'GET', path: '/plans', successDescription: '200 response' })
  .input(
    z.object({
      owner: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      maxResults: z.string().exactOptional(),
    }),
  )
  .output(PlansSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlansPlanId = os
  .route({ method: 'GET', path: '/plans/{planId}', successDescription: '200 response' })
  .input(z.object({ planId: z.string() }))
  .output(PlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
