import { os } from '@orpc/server'
import {
  GetModelPackageGroupPolicyInputSchema,
  GetModelPackageGroupPolicyOutputSchema,
} from '../components'

export const postXAmzTargetSageMakerGetModelPackageGroupPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy',
    description:
      'Gets a resource policy that manages access for a model group. For information about resource policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_identity-vs-resource.html">Identity-based policies and resource-based policies</a> in the <i>Amazon Web Services Identity and Access Management User Guide.</i>.',
    successDescription: 'Success',
  })
  .input(GetModelPackageGroupPolicyInputSchema)
  .output(GetModelPackageGroupPolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
