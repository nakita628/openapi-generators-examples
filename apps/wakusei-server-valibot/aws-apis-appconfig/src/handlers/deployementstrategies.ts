import { os } from '@orpc/server'
import * as v from 'valibot'

export const deleteDeployementstrategiesDeploymentStrategyId = os
  .route({
    method: 'DELETE',
    path: '/deployementstrategies/{DeploymentStrategyId}',
    description:
      'Deletes a deployment strategy. Deleting a deployment strategy does not delete a configuration from a host.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      DeploymentStrategyId: v.pipe(
        v.string(),
        v.regex(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
