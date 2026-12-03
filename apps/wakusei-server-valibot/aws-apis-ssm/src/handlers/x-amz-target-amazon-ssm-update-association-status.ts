import { os } from '@orpc/server'
import {
  UpdateAssociationStatusRequestSchema,
  UpdateAssociationStatusResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMUpdateAssociationStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.UpdateAssociationStatus',
    description:
      '<p>Updates the status of the Amazon Web Services Systems Manager document (SSM document) associated with the specified managed node.</p> <p> <code>UpdateAssociationStatus</code> is primarily used by the Amazon Web Services Systems Manager Agent (SSM Agent) to report status updates about your associations and is only used for associations created with the <code>InstanceId</code> legacy parameter.</p>',
    successDescription: 'Success',
  })
  .input(UpdateAssociationStatusRequestSchema)
  .output(UpdateAssociationStatusResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
