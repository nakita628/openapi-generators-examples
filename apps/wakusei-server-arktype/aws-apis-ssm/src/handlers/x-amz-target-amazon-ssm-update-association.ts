import { os } from '@orpc/server'
import { UpdateAssociationRequestSchema, UpdateAssociationResultSchema } from '../components'

export const postXAmzTargetAmazonSSMUpdateAssociation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.UpdateAssociation',
    description:
      "<p>Updates an association. You can update the association name and version, the document version, schedule, parameters, and Amazon Simple Storage Service (Amazon S3) output. When you call <code>UpdateAssociation</code>, the system removes all optional parameters from the request and overwrites the association with null values for those parameters. This is by design. You must specify all optional parameters in the call, even if you are not changing the parameters. This includes the <code>Name</code> parameter. Before calling this API action, we recommend that you call the <a>DescribeAssociation</a> API operation and make a note of all optional parameters required for your <code>UpdateAssociation</code> call.</p> <p>In order to call this API operation, a user, group, or role must be granted permission to call the <a>DescribeAssociation</a> API operation. If you don't have permission to call <code>DescribeAssociation</code>, then you receive the following error: <code>An error occurred (AccessDeniedException) when calling the UpdateAssociation operation: User: &lt;user_arn&gt; isn't authorized to perform: ssm:DescribeAssociation on resource: &lt;resource_arn&gt;</code> </p> <important> <p>When you update an association, the association immediately runs against the specified targets. You can add the <code>ApplyOnlyAtCronInterval</code> parameter to run the association during the next schedule run.</p> </important>",
    successDescription: 'Success',
  })
  .input(UpdateAssociationRequestSchema)
  .output(UpdateAssociationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
