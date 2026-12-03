import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteSSHPublicKey = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteSSHPublicKey',
    description:
      '<p>Deletes the specified SSH public key.</p> <p>The SSH public key deleted by this operation is used only for authenticating the associated IAM user to an CodeCommit repository. For more information about using SSH keys to authenticate to an CodeCommit repository, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/setting-up-credentials-ssh.html">Set up CodeCommit for SSH connections</a> in the <i>CodeCommit User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      SSHPublicKeyId: type('string')
        .and(/[\w]+/)
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: type("'DeleteSSHPublicKey'"),
      Version: type("'2010-05-08'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteSSHPublicKey = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteSSHPublicKey',
    description:
      '<p>Deletes the specified SSH public key.</p> <p>The SSH public key deleted by this operation is used only for authenticating the associated IAM user to an CodeCommit repository. For more information about using SSH keys to authenticate to an CodeCommit repository, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/setting-up-credentials-ssh.html">Set up CodeCommit for SSH connections</a> in the <i>CodeCommit User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteSSHPublicKey'"), Version: type("'2010-05-08'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
