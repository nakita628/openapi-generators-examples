import { os } from '@orpc/server'
import * as v from 'valibot'
import { CancelDeploymentJobResponseSchema } from '../components'

export const postCancelDeploymentJob = os
  .route({
    method: 'POST',
    path: '/cancelDeploymentJob',
    description:
      '<p>Cancels the specified deployment job.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    v.object({
      job: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The deployment job ARN to cancel.'),
      ),
    }),
  )
  .output(CancelDeploymentJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
