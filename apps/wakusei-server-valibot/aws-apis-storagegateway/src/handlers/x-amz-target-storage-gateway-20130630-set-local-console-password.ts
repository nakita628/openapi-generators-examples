import { os } from '@orpc/server'
import {
  SetLocalConsolePasswordInputSchema,
  SetLocalConsolePasswordOutputSchema,
} from '../components'

export const postXAmzTargetStorageGateway20130630SetLocalConsolePassword = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.SetLocalConsolePassword',
    description:
      "Sets the password for your VM local console. When you log in to the local console for the first time, you log in to the VM with the default credentials. We recommend that you set a new password. You don't need to know the default password to set a new password.",
    successDescription: 'Success',
  })
  .input(SetLocalConsolePasswordInputSchema)
  .output(SetLocalConsolePasswordOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
