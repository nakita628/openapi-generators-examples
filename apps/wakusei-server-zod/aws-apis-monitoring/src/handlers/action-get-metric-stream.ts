import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetMetricStream = os
  .route({
    method: 'GET',
    path: '/#Action=GetMetricStream',
    description: 'Returns information about the metric stream that you specify.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Name: z.string().min(1).max(255),
      Action: z.literal('GetMetricStream'),
      Version: z.literal('2010-08-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetMetricStream = os
  .route({
    method: 'POST',
    path: '/#Action=GetMetricStream',
    description: 'Returns information about the metric stream that you specify.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('GetMetricStream'), Version: z.literal('2010-08-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
