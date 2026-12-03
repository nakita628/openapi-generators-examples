import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ id: z.uuid() }))
  .output(z.array(SksClusterDeprecatedResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
