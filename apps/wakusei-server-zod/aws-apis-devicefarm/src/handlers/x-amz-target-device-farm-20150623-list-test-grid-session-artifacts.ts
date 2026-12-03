import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResult: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      sessionArn: z.intersection(
        DeviceFarmArnSchema,
        z.any().meta({ description: 'The ARN of a <a>TestGridSession</a>. ' }),
      ),
      type: z
        .intersection(
          TestGridSessionArtifactCategorySchema,
          z.any().meta({ description: 'Limit results to a specified type of artifact.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListTestGridSessionArtifactsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
