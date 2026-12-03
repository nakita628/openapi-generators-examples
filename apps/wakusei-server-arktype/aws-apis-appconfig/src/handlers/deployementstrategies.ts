import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      DeploymentStrategyId: type('string').and(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
