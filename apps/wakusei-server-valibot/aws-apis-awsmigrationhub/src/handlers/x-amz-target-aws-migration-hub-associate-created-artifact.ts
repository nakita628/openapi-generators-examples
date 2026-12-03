import { os } from '@orpc/server'
import {
  AssociateCreatedArtifactRequestSchema,
  AssociateCreatedArtifactResultSchema,
} from '../components'

export const postXAmzTargetAWSMigrationHubAssociateCreatedArtifact = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact',
    description:
      "<p>Associates a created artifact of an AWS cloud resource, the target receiving the migration, with the migration task performed by a migration tool. This API has the following traits:</p> <ul> <li> <p>Migration tools can call the <code>AssociateCreatedArtifact</code> operation to indicate which AWS artifact is associated with a migration task.</p> </li> <li> <p>The created artifact name must be provided in ARN (Amazon Resource Name) format which will contain information about type and region; for example: <code>arn:aws:ec2:us-east-1:488216288981:image/ami-6d0ba87b</code>.</p> </li> <li> <p>Examples of the AWS resource behind the created artifact are, AMI's, EC2 instance, or DMS endpoint, etc.</p> </li> </ul>",
    successDescription: 'Success',
  })
  .input(AssociateCreatedArtifactRequestSchema)
  .output(AssociateCreatedArtifactResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
