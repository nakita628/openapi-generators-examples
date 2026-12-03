import { os } from '@orpc/server'
import { StartInstanceRequestSchema } from '../components'

export const postXAmzTargetOpsWorks20130218StartInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.StartInstance',
    description:
      '<p>Starts a specified instance. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-starting.html">Starting, Stopping, and Rebooting Instances</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(StartInstanceRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
