import { os } from '@orpc/server'
import {
  GetRepositorySyncStatusInputSchema,
  GetRepositorySyncStatusOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720GetRepositorySyncStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.GetRepositorySyncStatus',
    description:
      '<p>Get the sync status of a repository used for Proton template sync. For more information about template sync, see .</p> <note> <p>A repository sync status isn\'t tied to the Proton Repository resource (or any other Proton resource). Therefore, tags on an Proton Repository resource have no effect on this action. Specifically, you can\'t use these tags to control access to this action using Attribute-based access control (ABAC).</p> <p>For more information about ABAC, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/security_iam_service-with-iam.html#security_iam_service-with-iam-tags">ABAC</a> in the <i>Proton User Guide</i>.</p> </note>',
    successDescription: 'Success',
  })
  .input(GetRepositorySyncStatusInputSchema)
  .output(GetRepositorySyncStatusOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
