import { os } from '@orpc/server'
import {
  RegisterDefaultPatchBaselineRequestSchema,
  RegisterDefaultPatchBaselineResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMRegisterDefaultPatchBaseline = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline',
    description:
      '<p>Defines the default patch baseline for the relevant operating system.</p> <p>To reset the Amazon Web Services-predefined patch baseline as the default, specify the full patch baseline Amazon Resource Name (ARN) as the baseline ID value. For example, for CentOS, specify <code>arn:aws:ssm:us-east-2:733109147000:patchbaseline/pb-0574b43a65ea646ed</code> instead of <code>pb-0574b43a65ea646ed</code>.</p>',
    successDescription: 'Success',
  })
  .input(RegisterDefaultPatchBaselineRequestSchema)
  .output(RegisterDefaultPatchBaselineResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
