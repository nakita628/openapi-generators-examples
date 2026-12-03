import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionUpdateSSHPublicKey = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateSSHPublicKey',
    description:
      '<p>Sets the status of an IAM user\'s SSH public key to active or inactive. SSH public keys that are inactive cannot be used for authentication. This operation can be used to disable a user\'s SSH public key as part of a key rotation work flow.</p> <p>The SSH public key affected by this operation is used only for authenticating the associated IAM user to an CodeCommit repository. For more information about using SSH keys to authenticate to an CodeCommit repository, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/setting-up-credentials-ssh.html">Set up CodeCommit for SSH connections</a> in the <i>CodeCommit User Guide</i>.</p>',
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
      Status: v.picklist(['Active', 'Inactive']),
      Action: v.literal('UpdateSSHPublicKey'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateSSHPublicKey = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateSSHPublicKey',
    description:
      '<p>Sets the status of an IAM user\'s SSH public key to active or inactive. SSH public keys that are inactive cannot be used for authentication. This operation can be used to disable a user\'s SSH public key as part of a key rotation work flow.</p> <p>The SSH public key affected by this operation is used only for authenticating the associated IAM user to an CodeCommit repository. For more information about using SSH keys to authenticate to an CodeCommit repository, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/setting-up-credentials-ssh.html">Set up CodeCommit for SSH connections</a> in the <i>CodeCommit User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('UpdateSSHPublicKey'), Version: v.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
