import { os } from '@orpc/server'
import {
  DisassociateCreatedArtifactRequestSchema,
  DisassociateCreatedArtifactResultSchema,
} from '../components'

export const postXAmzTargetAWSMigrationHubDisassociateCreatedArtifact = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact',
    description:
      "<p>Disassociates a created artifact of an AWS resource with a migration task performed by a migration tool that was previously associated. This API has the following traits:</p> <ul> <li> <p>A migration user can call the <code>DisassociateCreatedArtifacts</code> operation to disassociate a created AWS Artifact from a migration task.</p> </li> <li> <p>The created artifact name must be provided in ARN (Amazon Resource Name) format which will contain information about type and region; for example: <code>arn:aws:ec2:us-east-1:488216288981:image/ami-6d0ba87b</code>.</p> </li> <li> <p>Examples of the AWS resource behind the created artifact are, AMI's, EC2 instance, or RDS instance, etc.</p> </li> </ul>",
    successDescription: 'Success',
  })
  .input(DisassociateCreatedArtifactRequestSchema)
  .output(DisassociateCreatedArtifactResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
