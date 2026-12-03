import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionGetMetricStream = os
  .route({
    method: 'GET',
    path: '/#Action=GetMetricStream',
    description: 'Returns information about the metric stream that you specify.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      Action: v.literal('GetMetricStream'),
      Version: v.literal('2010-08-01'),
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
  .input(v.object({ Action: v.literal('GetMetricStream'), Version: v.literal('2010-08-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
