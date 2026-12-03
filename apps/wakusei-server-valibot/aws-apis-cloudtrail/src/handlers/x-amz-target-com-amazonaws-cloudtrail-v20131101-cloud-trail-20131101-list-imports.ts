import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Destination: v.optional(
        v.intersect([
          EventDataStoreArnSchema,
          v.pipe(v.any(), v.description(' The ARN of the destination event data store. ')),
        ]),
      ),
      ImportStatus: v.optional(
        v.intersect([
          ImportStatusSchema,
          v.pipe(v.any(), v.description(' The status of the import. ')),
        ]),
      ),
    }),
  )
  .output(ListImportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
