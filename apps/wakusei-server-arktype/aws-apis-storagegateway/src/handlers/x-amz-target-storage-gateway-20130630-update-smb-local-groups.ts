import { os } from '@orpc/server'
import { UpdateSMBLocalGroupsInputSchema, UpdateSMBLocalGroupsOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630UpdateSMBLocalGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.UpdateSMBLocalGroups',
    description:
      'Updates the list of Active Directory users and groups that have special permissions for SMB file shares on the gateway.',
    successDescription: 'Success',
  })
  .input(UpdateSMBLocalGroupsInputSchema)
  .output(UpdateSMBLocalGroupsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
