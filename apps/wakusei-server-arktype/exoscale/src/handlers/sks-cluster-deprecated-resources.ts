import { os } from '@orpc/server'
import { type } from 'arktype'
import { SksClusterDeprecatedResourceSchema } from '../components'

export const getSksClusterDeprecatedResourcesId = os
  .route({
    method: 'GET',
    path: '/sks-cluster-deprecated-resources/{id}',
    tags: ['cluster'],
    summary: 'Resources that are scheduled to be removed in future kubernetes releases',
    description: 'This operation returns the deprecated resources for a given cluster',
    successDescription: '200',
  })
  .input(type({ id: type('string.uuid') }))
  .output(type(SksClusterDeprecatedResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
