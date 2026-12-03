import { os } from '@orpc/server'
import * as z from 'zod'
import { SyncDeploymentJobResponseSchema } from '../components'

export const postSyncDeploymentJob = os
  .route({
    method: 'POST',
    path: '/syncDeploymentJob',
    description:
      '<p>Syncrhonizes robots in a fleet to the latest deployment. This is helpful if robots were added after a deployment.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    z.object({
      clientRequestToken: z
        .string()
        .regex(/[a-zA-Z0-9_\-=]*/)
        .min(1)
        .max(64)
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      fleet: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({ description: 'The target fleet for the synchronization.' }),
    }),
  )
  .output(SyncDeploymentJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
