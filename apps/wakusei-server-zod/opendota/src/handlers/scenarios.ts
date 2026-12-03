import { os } from '@orpc/server'
import * as z from 'zod'

export const getScenariosItemTimings = os
  .route({
    method: 'GET',
    path: '/scenarios/itemTimings',
    tags: ['scenarios'],
    summary: 'GET /scenarios/itemTimings',
    description:
      'Win rates for certain item timings on a hero for items that cost at least 1400 gold',
    successDescription: 'Success',
  })
  .input(
    z.object({
      item: z.string().exactOptional(),
      hero_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScenariosLaneRoles = os
  .route({
    method: 'GET',
    path: '/scenarios/laneRoles',
    tags: ['scenarios'],
    summary: 'GET /scenarios/laneRoles',
    description: 'Win rates for heroes in certain lane roles',
    successDescription: 'Success',
  })
  .input(
    z.object({
      lane_role: z.string().exactOptional(),
      hero_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScenariosMisc = os
  .route({
    method: 'GET',
    path: '/scenarios/misc',
    tags: ['scenarios'],
    summary: 'GET /scenarios/misc',
    description: 'Miscellaneous team scenarios',
    successDescription: 'Success',
  })
  .input(z.object({ scenario: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
