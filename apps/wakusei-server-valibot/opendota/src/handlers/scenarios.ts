import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      item: v.optional(v.string()),
      hero_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      lane_role: v.optional(v.string()),
      hero_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .input(v.object({ scenario: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
