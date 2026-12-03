import { os } from '@orpc/server'
import { UpdateOpsItemRequestSchema, UpdateOpsItemResponseSchema } from '../components'

export const postXAmzTargetAmazonSSMUpdateOpsItem = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.UpdateOpsItem',
    description:
      '<p>Edit or change an OpsItem. You must have permission in Identity and Access Management (IAM) to update an OpsItem. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-setup.html">Set up OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <p>Operations engineers and IT professionals use Amazon Web Services Systems Manager OpsCenter to view, investigate, and remediate operational issues impacting the performance and health of their Amazon Web Services resources. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter.html">OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(UpdateOpsItemRequestSchema)
  .output(UpdateOpsItemResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
