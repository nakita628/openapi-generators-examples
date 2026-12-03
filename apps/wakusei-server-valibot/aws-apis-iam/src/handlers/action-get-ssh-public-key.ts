import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionGetSSHPublicKey = os
  .route({
    method: 'GET',
    path: '/#Action=GetSSHPublicKey',
    description:
      '<p>Retrieves the specified SSH public key, including metadata about the key.</p> <p>The SSH public key retrieved by this operation is used only for authenticating the associated IAM user to an CodeCommit repository. For more information about using SSH keys to authenticate to an CodeCommit repository, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/setting-up-credentials-ssh.html">Set up CodeCommit for SSH connections</a> in the <i>CodeCommit User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      SSHPublicKeyId: v.pipe(
        v.string(),
        v.regex(/[\w]+/),
        v.minCodePoints(20),
        v.maxCodePoints(128),
      ),
      Encoding: v.picklist(['SSH', 'PEM']),
      Action: v.literal('GetSSHPublicKey'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetSSHPublicKey = os
  .route({
    method: 'POST',
    path: '/#Action=GetSSHPublicKey',
    description:
      '<p>Retrieves the specified SSH public key, including metadata about the key.</p> <p>The SSH public key retrieved by this operation is used only for authenticating the associated IAM user to an CodeCommit repository. For more information about using SSH keys to authenticate to an CodeCommit repository, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/setting-up-credentials-ssh.html">Set up CodeCommit for SSH connections</a> in the <i>CodeCommit User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('GetSSHPublicKey'), Version: v.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
