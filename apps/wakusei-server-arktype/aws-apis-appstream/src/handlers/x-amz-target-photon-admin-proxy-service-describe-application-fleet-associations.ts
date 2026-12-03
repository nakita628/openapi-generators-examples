import { os } from '@orpc/server'
import {
  DescribeApplicationFleetAssociationsRequestSchema,
  DescribeApplicationFleetAssociationsResultSchema,
} from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDescribeApplicationFleetAssociations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations',
    description:
      'Retrieves a list that describes one or more application fleet associations. Either ApplicationArn or FleetName must be specified.',
    successDescription: 'Success',
  })
  .input(DescribeApplicationFleetAssociationsRequestSchema)
  .output(DescribeApplicationFleetAssociationsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
