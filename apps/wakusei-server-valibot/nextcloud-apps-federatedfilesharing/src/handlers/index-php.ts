import { os } from '@orpc/server'
import * as v from 'valibot'

export const postIndexPhpAppsFederatedfilesharingCreateFederatedShare = os
  .route({
    method: 'POST',
    path: '/index.php/apps/federatedfilesharing/createFederatedShare',
    tags: ['mount_public_link'],
    summary: 'send federated share to a user of a public link',
    successDescription: 'Remote URL returned',
  })
  .input(
    v.object({
      shareWith: v.pipe(v.string(), v.description('Username to share with')),
      token: v.pipe(v.string(), v.description('Token of the share')),
      password: v.pipe(v.optional(v.string(), ''), v.description('Password of the share')),
    }),
  )
  .output(v.object({ remoteUrl: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
