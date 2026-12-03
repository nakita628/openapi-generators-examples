import { os } from '@orpc/server'
import * as z from 'zod'
import { ListImportFailuresResponseSchema, UUIDSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListImportFailures = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListImportFailures',
    description: ' Returns a list of failures for the specified import. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ImportId: z.intersection(
        UUIDSchema,
        z.any().meta({ description: ' The ID of the import. ' }),
      ),
    }),
  )
  .output(ListImportFailuresResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
