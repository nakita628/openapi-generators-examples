import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionResumeCluster = os
  .route({
    method: 'GET',
    path: '/#Action=ResumeCluster',
    description: 'Resumes a paused cluster.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClusterIdentifier: z.string().max(2147483647),
      Action: z.literal('ResumeCluster'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionResumeCluster = os
  .route({
    method: 'POST',
    path: '/#Action=ResumeCluster',
    description: 'Resumes a paused cluster.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ResumeCluster'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
