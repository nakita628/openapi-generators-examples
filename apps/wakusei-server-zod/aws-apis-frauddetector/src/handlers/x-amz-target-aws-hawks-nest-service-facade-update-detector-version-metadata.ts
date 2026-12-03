import { os } from '@orpc/server'
import {
  UpdateDetectorVersionMetadataRequestSchema,
  UpdateDetectorVersionMetadataResultSchema,
} from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateDetectorVersionMetadata',
    description:
      "Updates the detector version's description. You can update the metadata for any detector version (<code>DRAFT, ACTIVE,</code> or <code>INACTIVE</code>). ",
    successDescription: 'Success',
  })
  .input(UpdateDetectorVersionMetadataRequestSchema)
  .output(UpdateDetectorVersionMetadataResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
