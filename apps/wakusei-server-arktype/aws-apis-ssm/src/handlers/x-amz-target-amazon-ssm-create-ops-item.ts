import { os } from '@orpc/server'
import { CreateOpsItemRequestSchema, CreateOpsItemResponseSchema } from '../components'

export const postXAmzTargetAmazonSSMCreateOpsItem = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.CreateOpsItem',
    description:
      '<p>Creates a new OpsItem. You must have permission in Identity and Access Management (IAM) to create a new OpsItem. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-setup.html">Set up OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <p>Operations engineers and IT professionals use Amazon Web Services Systems Manager OpsCenter to view, investigate, and remediate operational issues impacting the performance and health of their Amazon Web Services resources. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter.html">Amazon Web Services Systems Manager OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(CreateOpsItemRequestSchema)
  .output(CreateOpsItemResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
