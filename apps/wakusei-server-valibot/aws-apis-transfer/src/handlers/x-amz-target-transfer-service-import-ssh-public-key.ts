import { os } from '@orpc/server'
import { ImportSshPublicKeyRequestSchema, ImportSshPublicKeyResponseSchema } from '../components'

export const postXAmzTargetTransferServiceImportSshPublicKey = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.ImportSshPublicKey',
    description:
      '<p>Adds a Secure Shell (SSH) public key to a user account identified by a <code>UserName</code> value assigned to the specific file transfer protocol-enabled server, identified by <code>ServerId</code>.</p> <p>The response returns the <code>UserName</code> value, the <code>ServerId</code> value, and the name of the <code>SshPublicKeyId</code>.</p>',
    successDescription: 'Success',
  })
  .input(ImportSshPublicKeyRequestSchema)
  .output(ImportSshPublicKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
