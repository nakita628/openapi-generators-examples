import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteMetricStream = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteMetricStream',
    description: 'Permanently deletes the metric stream that you specify.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Name: z.string().min(1).max(255),
      Action: z.literal('DeleteMetricStream'),
      Version: z.literal('2010-08-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteMetricStream = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteMetricStream',
    description: 'Permanently deletes the metric stream that you specify.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteMetricStream'), Version: z.literal('2010-08-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
