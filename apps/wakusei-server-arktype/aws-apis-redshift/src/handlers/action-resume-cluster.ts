import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionResumeCluster = os
  .route({
    method: 'GET',
    path: '/#Action=ResumeCluster',
    description: 'Resumes a paused cluster.',
    successDescription: 'Success',
  })
  .input(
    type({
      ClusterIdentifier: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Action: type("'ResumeCluster'"),
      Version: type("'2012-12-01'"),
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
  .input(type({ Action: type("'ResumeCluster'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
