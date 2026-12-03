import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'nextToken?': type('string'),
      arn: type(AmazonResourceNameSchema).and(
        type('unknown').describe('The run, job, suite, or test ARN.'),
      ),
      type: type(ArtifactCategorySchema).and(
        type('unknown').describe(
          "<p>The artifacts' type.</p> <p>Allowed values include:</p> <ul> <li> <p>FILE</p> </li> <li> <p>LOG</p> </li> <li> <p>SCREENSHOT</p> </li> </ul>",
        ),
      ),
    }),
  )
  .output(ListArtifactsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
