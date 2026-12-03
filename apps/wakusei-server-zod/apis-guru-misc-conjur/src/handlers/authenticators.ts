import { os } from '@orpc/server'
import * as z from 'zod'

export const getAuthenticators = os
  .route({
    method: 'GET',
    path: '/authenticators',
    tags: ['status'],
    summary: 'Details about which authenticators are on the Conjur Server',
    description:
      'Response contains three members: installed, configured, and enabled.\n\ninstalled: The authenticator is implemented in Conjur and is available for configuration\nconfigured: The authenticator has a webservice in the DB that was loaded by policy\nenabled: The authenticator is enabled (in the DB or in the ENV) and is ready for authentication\n',
    successDescription: 'Details about authenticators for this Conjur server',
  })
  .output(
    z.object({
      configured: z
        .array(z.string())
        .meta({
          description: 'The authenticators configured on the Conjur server',
          examples: [['authn']],
        })
        .exactOptional(),
      enabled: z
        .array(z.string())
        .meta({
          description: 'The authenticators enabled on the Conjur server',
          examples: [['authn']],
        })
        .exactOptional(),
      installed: z
        .array(z.string())
        .meta({
          description: 'The authenticators installed on the Conjur server',
          examples: [['authn']],
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
