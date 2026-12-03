import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResult: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      sessionArn: v.intersect([
        DeviceFarmArnSchema,
        v.pipe(v.any(), v.description('The ARN of a <a>TestGridSession</a>. ')),
      ]),
      type: v.optional(
        v.intersect([
          TestGridSessionArtifactCategorySchema,
          v.pipe(v.any(), v.description('Limit results to a specified type of artifact.')),
        ]),
      ),
    }),
  )
  .output(ListTestGridSessionArtifactsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
