import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AmazonResourceNameSchema,
  ArtifactCategorySchema,
  ListArtifactsResultSchema,
} from '../components'

export const postXAmzTargetDeviceFarm20150623ListArtifacts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListArtifacts',
    description: 'Gets information about artifacts.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(v.string()),
      arn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description('The run, job, suite, or test ARN.')),
      ]),
      type: v.intersect([
        ArtifactCategorySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The artifacts' type.</p> <p>Allowed values include:</p> <ul> <li> <p>FILE</p> </li> <li> <p>LOG</p> </li> <li> <p>SCREENSHOT</p> </li> </ul>",
          ),
        ),
      ]),
    }),
  )
  .output(ListArtifactsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
