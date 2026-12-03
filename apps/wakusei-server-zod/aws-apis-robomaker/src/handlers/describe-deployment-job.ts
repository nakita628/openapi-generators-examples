import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeDeploymentJobResponseSchema } from '../components'

export const postDescribeDeploymentJob = os
  .route({
    method: 'POST',
    path: '/describeDeploymentJob',
    description:
      '<p>Describes a deployment job.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    z.object({
      job: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({ description: 'The Amazon Resource Name (ARN) of the deployment job.' }),
    }),
  )
  .output(DescribeDeploymentJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
