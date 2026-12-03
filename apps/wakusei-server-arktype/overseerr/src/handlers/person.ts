import { os } from '@orpc/server'
import { type } from 'arktype'
import { CreditCastSchema, CreditCrewSchema, PersonDetailsSchema } from '../components'

export const getPersonPersonId = os
  .route({
    method: 'GET',
    path: '/person/{personId}',
    tags: ['person'],
    summary: 'Get person details',
    description: 'Returns person details based on provided personId in a JSON object.',
    successDescription: 'Returned person',
  })
  .input(
    type({
      personId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': type('string'),
    }),
  )
  .output(PersonDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPersonPersonIdCombinedCredits = os
  .route({
    method: 'GET',
    path: '/person/{personId}/combined_credits',
    tags: ['person'],
    summary: 'Get combined credits',
    description:
      "Returns the person's combined credits based on the provided personId in a JSON object.",
    successDescription: 'Returned combined credits',
  })
  .input(
    type({
      personId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': type('string'),
    }),
  )
  .output(
    type({
      'cast?': type(CreditCastSchema).array(),
      'crew?': type(CreditCrewSchema).array(),
      'id?': 'number',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
