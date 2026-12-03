import { os } from '@orpc/server'
import * as z from 'zod'

export const postIndexPhpAppsFederatedfilesharingCreateFederatedShare = os
  .route({
    method: 'POST',
    path: '/index.php/apps/federatedfilesharing/createFederatedShare',
    tags: ['mount_public_link'],
    summary: 'send federated share to a user of a public link',
    successDescription: 'Remote URL returned',
  })
  .input(
    z.object({
      shareWith: z.string().meta({ description: 'Username to share with' }),
      token: z.string().meta({ description: 'Token of the share' }),
      password: z
        .string()
        .default('')
        .meta({ description: 'Password of the share' })
        .exactOptional(),
    }),
  )
  .output(z.object({ remoteUrl: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
