import { os } from '@orpc/server'
import { SetSMBGuestPasswordInputSchema, SetSMBGuestPasswordOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630SetSMBGuestPassword = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.SetSMBGuestPassword',
    description:
      'Sets the password for the guest user <code>smbguest</code>. The <code>smbguest</code> user is the user when the authentication method for the file share is set to <code>GuestAccess</code>. This operation only supported for S3 File Gateways',
    successDescription: 'Success',
  })
  .input(SetSMBGuestPasswordInputSchema)
  .output(SetSMBGuestPasswordOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
