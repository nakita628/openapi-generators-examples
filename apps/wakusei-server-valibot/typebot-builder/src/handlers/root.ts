import { os } from '@orpc/server'
import * as v from 'valibot'

export const getBlockTypeOauthAuthorize = os
  .route({ method: 'GET', path: '/{blockType}/oauth/authorize' })
  .input(
    v.object({
      blockType: v.string(),
      clientId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      state: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
