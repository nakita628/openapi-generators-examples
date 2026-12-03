import { os } from '@orpc/server'
import * as z from 'zod'

export const getBlockTypeOauthAuthorize = os
  .route({ method: 'GET', path: '/{blockType}/oauth/authorize' })
  .input(
    z.object({
      blockType: z.string(),
      clientId: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      state: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
