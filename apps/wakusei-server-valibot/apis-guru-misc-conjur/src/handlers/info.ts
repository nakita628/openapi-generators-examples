import { os } from '@orpc/server'
import * as v from 'valibot'

export const getInfo = os
  .route({
    method: 'GET',
    path: '/info',
    tags: ['status'],
    summary: 'Basic information about the Conjur Enterprise server',
    description:
      'Information about the Conjur Enterprise node which was queried against.\n\nIncludes authenticator info, release/version info, configuration details,\ninternal services, and role information.\n',
    successDescription: 'info',
  })
  .output(
    v.partial(
      v.object({
        authenticators: v.partial(
          v.object({
            configured: v.array(v.string()),
            enabled: v.array(v.string()),
            installed: v.array(v.string()),
          }),
        ),
        configuration: v.object({}),
        container: v.string(),
        release: v.string(),
        role: v.string(),
        services: v.object({}),
        version: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
