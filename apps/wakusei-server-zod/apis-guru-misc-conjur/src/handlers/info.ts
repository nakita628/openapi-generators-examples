import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      authenticators: z
        .object({
          configured: z.array(z.string()).exactOptional(),
          enabled: z.array(z.string()).exactOptional(),
          installed: z.array(z.string()).exactOptional(),
        })
        .exactOptional(),
      configuration: z.object({}).exactOptional(),
      container: z.string().exactOptional(),
      release: z.string().exactOptional(),
      role: z.string().exactOptional(),
      services: z.object({}).exactOptional(),
      version: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
