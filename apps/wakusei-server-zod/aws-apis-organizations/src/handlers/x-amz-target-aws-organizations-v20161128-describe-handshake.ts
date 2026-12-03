import { os } from '@orpc/server'
import { DescribeHandshakeRequestSchema, DescribeHandshakeResponseSchema } from '../components'

export const postXAmzTargetAWSOrganizationsV20161128DescribeHandshake = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake',
    description:
      "<p>Retrieves information about a previously requested handshake. The handshake ID comes from the response to the original <a>InviteAccountToOrganization</a> operation that generated the handshake.</p> <p>You can access handshakes that are <code>ACCEPTED</code>, <code>DECLINED</code>, or <code>CANCELED</code> for only 30 days after they change to that state. They're then deleted and no longer accessible.</p> <p>This operation can be called from any account in the organization.</p>",
    successDescription: 'Success',
  })
  .input(DescribeHandshakeRequestSchema)
  .output(DescribeHandshakeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
