import { os } from '@orpc/server'
import * as z from 'zod'
import { GetMinuteUsageResponseSchema } from '../components'

export const postMinuteUsage = os
  .route({
    method: 'POST',
    path: '/minute-usage',
    description: 'Returns the number of minutes used by account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      month: z
        .int()
        .min(1)
        .max(12)
        .meta({ description: 'The month being requested, with a value of 1-12.' }),
      year: z
        .int()
        .min(2018)
        .max(3000)
        .meta({ description: 'The year being requested, in the format of YYYY.' }),
    }),
  )
  .output(GetMinuteUsageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
