import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'item?': type('string'),
      'hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'lane_role?': type('string'),
      'hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ 'scenario?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
