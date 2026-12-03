import { os } from '@orpc/server'
import {
  PutModelPackageGroupPolicyInputSchema,
  PutModelPackageGroupPolicyOutputSchema,
} from '../components'

export const postXAmzTargetSageMakerPutModelPackageGroupPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy',
    description:
      'Adds a resouce policy to control access to a model group. For information about resoure policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_identity-vs-resource.html">Identity-based policies and resource-based policies</a> in the <i>Amazon Web Services Identity and Access Management User Guide.</i>.',
    successDescription: 'Success',
  })
  .input(PutModelPackageGroupPolicyInputSchema)
  .output(PutModelPackageGroupPolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
