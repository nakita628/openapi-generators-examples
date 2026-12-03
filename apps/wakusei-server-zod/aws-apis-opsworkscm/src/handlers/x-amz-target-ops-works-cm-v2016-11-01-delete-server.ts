import { os } from '@orpc/server'
import { DeleteServerRequestSchema, DeleteServerResponseSchema } from '../components'

export const postXAmzTargetOpsWorksCMV20161101DeleteServer = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer',
    description:
      "<p> Deletes the server and the underlying AWS CloudFormation stacks (including the server's EC2 instance). When you run this command, the server state is updated to <code>DELETING</code>. After the server is deleted, it is no longer returned by <code>DescribeServer</code> requests. If the AWS CloudFormation stack cannot be deleted, the server cannot be deleted. </p> <p> This operation is asynchronous. </p> <p> An <code>InvalidStateException</code> is thrown when a server deletion is already in progress. A <code>ResourceNotFoundException</code> is thrown when the server does not exist. A <code>ValidationException</code> is raised when parameters of the request are not valid. </p> <p> </p>",
    successDescription: 'Success',
  })
  .input(DeleteServerRequestSchema)
  .output(DeleteServerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
