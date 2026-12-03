import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetMinuteUsageResponseSchema } from '../components'

export const postMinuteUsage = os
  .route({
    method: 'POST',
    path: '/minute-usage',
    description: 'Returns the number of minutes used by account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
        v.description('The month being requested, with a value of 1-12.'),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(2018), v.maxValue(3000)),
        v.description('The year being requested, in the format of YYYY.'),
      ),
    }),
  )
  .output(GetMinuteUsageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
