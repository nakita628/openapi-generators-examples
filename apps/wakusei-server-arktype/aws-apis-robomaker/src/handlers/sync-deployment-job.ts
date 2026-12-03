import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      clientRequestToken: type('string')
        .and(/[a-zA-Z0-9_\-=]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      fleet: type('string')
        .and(/arn:.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe('The target fleet for the synchronization.'),
    }),
  )
  .output(SyncDeploymentJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
