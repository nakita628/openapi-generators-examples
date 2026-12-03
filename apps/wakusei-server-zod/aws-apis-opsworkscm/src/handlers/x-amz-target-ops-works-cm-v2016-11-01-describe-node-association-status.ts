import { os } from '@orpc/server'
import {
  DescribeNodeAssociationStatusRequestSchema,
  DescribeNodeAssociationStatusResponseSchema,
} from '../components'

export const postXAmzTargetOpsWorksCMV20161101DescribeNodeAssociationStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus',
    description:
      '<p> Returns the current status of an existing association or disassociation request. </p> <p> A <code>ResourceNotFoundException</code> is thrown when no recent association or disassociation request with the specified token is found, or when the server does not exist. A <code>ValidationException</code> is raised when parameters of the request are not valid. </p>',
    successDescription: 'Success',
  })
  .input(DescribeNodeAssociationStatusRequestSchema)
  .output(DescribeNodeAssociationStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
