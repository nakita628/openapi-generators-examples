import { os } from '@orpc/server'
import {
  UpdateManagedInstanceRoleRequestSchema,
  UpdateManagedInstanceRoleResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMUpdateManagedInstanceRole = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole',
    description:
      'Changes the Identity and Access Management (IAM) role that is assigned to the on-premises server, edge device, or virtual machines (VM). IAM roles are first assigned to these hybrid nodes during the activation process. For more information, see <a>CreateActivation</a>.',
    successDescription: 'Success',
  })
  .input(UpdateManagedInstanceRoleRequestSchema)
  .output(UpdateManagedInstanceRoleResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
