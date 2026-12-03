import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetMinuteUsageResponseSchema } from '../components'

export const postMinuteUsage = os
  .route({
    method: 'POST',
    path: '/minute-usage',
    description: 'Returns the number of minutes used by account.',
    successDescription: 'Success',
  })
  .input(
    type({
      month: type('number.integer >= 1 & number.integer <= 12').describe(
        'The month being requested, with a value of 1-12.',
      ),
      year: type('number.integer >= 2018 & number.integer <= 3000').describe(
        'The year being requested, in the format of YYYY.',
      ),
    }),
  )
  .output(GetMinuteUsageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
