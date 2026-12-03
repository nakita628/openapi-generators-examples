import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      nextToken: z.string().exactOptional(),
      arn: z.intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: 'The run, job, suite, or test ARN.' }),
      ),
      type: z.intersection(
        ArtifactCategorySchema,
        z
          .any()
          .meta({
            description:
              "<p>The artifacts' type.</p> <p>Allowed values include:</p> <ul> <li> <p>FILE</p> </li> <li> <p>LOG</p> </li> <li> <p>SCREENSHOT</p> </li> </ul>",
          }),
      ),
    }),
  )
  .output(ListArtifactsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
