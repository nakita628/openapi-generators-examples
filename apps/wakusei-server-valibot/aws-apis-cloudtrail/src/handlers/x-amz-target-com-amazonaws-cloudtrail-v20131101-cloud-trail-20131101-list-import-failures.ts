import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListImportFailuresResponseSchema, UUIDSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListImportFailures = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListImportFailures',
    description: ' Returns a list of failures for the specified import. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ImportId: v.intersect([
        UUIDSchema,
        v.pipe(v.any(), v.description(' The ID of the import. ')),
      ]),
    }),
  )
  .output(ListImportFailuresResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
