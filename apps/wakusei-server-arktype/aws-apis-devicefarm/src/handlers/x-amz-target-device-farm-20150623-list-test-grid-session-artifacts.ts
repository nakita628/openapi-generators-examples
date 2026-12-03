import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DeviceFarmArnSchema,
  ListTestGridSessionArtifactsResultSchema,
  TestGridSessionArtifactCategorySchema,
} from '../components'

export const postXAmzTargetDeviceFarm20150623ListTestGridSessionArtifacts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListTestGridSessionArtifacts',
    description: 'Retrieves a list of artifacts created during the session.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResult?': type('string'),
      'nextToken?': type('string'),
      sessionArn: type(DeviceFarmArnSchema).and(
        type('unknown').describe('The ARN of a <a>TestGridSession</a>. '),
      ),
      'type?': type(TestGridSessionArtifactCategorySchema).and(
        type('unknown').describe('Limit results to a specified type of artifact.'),
      ),
    }),
  )
  .output(ListTestGridSessionArtifactsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
