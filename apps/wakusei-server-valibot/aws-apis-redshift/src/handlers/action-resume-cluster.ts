import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionResumeCluster = os
  .route({
    method: 'GET',
    path: '/#Action=ResumeCluster',
    description: 'Resumes a paused cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      Action: v.literal('ResumeCluster'),
      Version: v.literal('2012-12-01'),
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
  .input(v.object({ Action: v.literal('ResumeCluster'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
