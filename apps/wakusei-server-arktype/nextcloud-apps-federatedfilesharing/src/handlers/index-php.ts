import { os } from '@orpc/server'
import { type } from 'arktype'

export const postIndexPhpAppsFederatedfilesharingCreateFederatedShare = os
  .route({
    method: 'POST',
    path: '/index.php/apps/federatedfilesharing/createFederatedShare',
    tags: ['mount_public_link'],
    summary: 'send federated share to a user of a public link',
    successDescription: 'Remote URL returned',
  })
  .input(
    type({
      shareWith: type('string').describe('Username to share with'),
      token: type('string').describe('Token of the share'),
      'password?': type('string').describe('Password of the share'),
    }),
  )
  .output(type({ remoteUrl: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
