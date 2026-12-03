import { os } from '@orpc/server'
import { DisassociateNodeRequestSchema, DisassociateNodeResponseSchema } from '../components'

export const postXAmzTargetOpsWorksCMV20161101DisassociateNode = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode',
    description:
      "<p> Disassociates a node from an AWS OpsWorks CM server, and removes the node from the server's managed nodes. After a node is disassociated, the node key pair is no longer valid for accessing the configuration manager's API. For more information about how to associate a node, see <a>AssociateNode</a>. </p> <p>A node can can only be disassociated from a server that is in a <code>HEALTHY</code> state. Otherwise, an <code>InvalidStateException</code> is thrown. A <code>ResourceNotFoundException</code> is thrown when the server does not exist. A <code>ValidationException</code> is raised when parameters of the request are not valid. </p>",
    successDescription: 'Success',
  })
  .input(DisassociateNodeRequestSchema)
  .output(DisassociateNodeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
