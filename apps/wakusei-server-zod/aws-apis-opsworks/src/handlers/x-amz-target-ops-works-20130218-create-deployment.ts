import { os } from '@orpc/server'
import { CreateDeploymentRequestSchema, CreateDeploymentResultSchema } from '../components'

export const postXAmzTargetOpsWorks20130218CreateDeployment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.CreateDeployment',
    description:
      '<p>Runs deployment or stack commands. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-deploying.html">Deploying Apps</a> and <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-commands.html">Run Stack Commands</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Deploy or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(CreateDeploymentRequestSchema)
  .output(CreateDeploymentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
