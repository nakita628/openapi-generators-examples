import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EventDataStoreArnSchema,
  ImportStatusSchema,
  ListImportsResponseSchema,
} from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListImports = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListImports',
    description:
      ' Returns information on all imports, or a select set of imports by <code>ImportStatus</code> or <code>Destination</code>. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Destination: z
        .intersection(
          EventDataStoreArnSchema,
          z.any().meta({ description: ' The ARN of the destination event data store. ' }),
        )
        .exactOptional(),
      ImportStatus: z
        .intersection(
          ImportStatusSchema,
          z.any().meta({ description: ' The status of the import. ' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListImportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
