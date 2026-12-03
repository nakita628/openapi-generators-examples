import { os } from '@orpc/server'
import {
  DescribeUserStackAssociationsRequestSchema,
  DescribeUserStackAssociationsResultSchema,
} from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDescribeUserStackAssociations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations',
    description:
      '<p>Retrieves a list that describes the UserStackAssociation objects. You must specify either or both of the following:</p> <ul> <li> <p>The stack name</p> </li> <li> <p>The user name (email address of the user associated with the stack) and the authentication type for the user</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(DescribeUserStackAssociationsRequestSchema)
  .output(DescribeUserStackAssociationsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
