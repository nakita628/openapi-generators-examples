import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListApplicationsOutputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006ListApplications = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.ListApplications',
    description:
      'Lists the applications registered with the IAM user or Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(v.object({ nextToken: v.optional(v.string()) }))
  .output(ListApplicationsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
