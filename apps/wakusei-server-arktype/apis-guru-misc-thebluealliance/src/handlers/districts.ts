import { os } from '@orpc/server'
import { type } from 'arktype'
import { DistrictListSchema } from '../components'

export const getDistrictsYear = os
  .route({
    method: 'GET',
    path: '/districts/{year}',
    tags: ['district'],
    description:
      'Gets a list of districts and their corresponding district key, for the given year.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(DistrictListSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
