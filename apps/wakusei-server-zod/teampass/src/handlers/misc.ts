import { os } from '@orpc/server'
import * as z from 'zod'

export const getMiscRefreshExtensionSettings = os
  .route({
    method: 'GET',
    path: '/misc/refreshExtensionSettings',
    summary: 'Get browser extension connection settings',
    successDescription: 'Browser extension connection settings',
  })
  .output(
    z.object({
      extension_fqdn: z.string(),
      extension_key: z.string(),
      extension_url: z.string(),
      teampass_version: z
        .string()
        .regex(/^\d+\.\d+\.\d+\.\d+$/)
        .meta({
          description:
            'Complete TeamPass server release version, refreshed independently of authentication.',
          examples: ['3.2.1.2'],
        }),
      teampass_version_major: z
        .string()
        .regex(/^\d+\.\d+\.\d+$/)
        .meta({
          description: 'Base TeamPass server version (major.minor.patch).',
          examples: ['3.2.1'],
        }),
      teampass_version_minor: z
        .string()
        .regex(/^\d+$/)
        .meta({ description: 'Final TeamPass release revision component.', examples: ['2'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMiscRefreshExtensionSettings = os
  .route({
    method: 'POST',
    path: '/misc/refreshExtensionSettings',
    summary: 'Get browser extension connection settings (POST variant)',
    successDescription: 'Browser extension connection settings',
  })
  .output(
    z.object({
      extension_fqdn: z.string(),
      extension_key: z.string(),
      extension_url: z.string(),
      teampass_version: z
        .string()
        .regex(/^\d+\.\d+\.\d+\.\d+$/)
        .meta({
          description:
            'Complete TeamPass server release version, refreshed independently of authentication.',
          examples: ['3.2.1.2'],
        }),
      teampass_version_major: z
        .string()
        .regex(/^\d+\.\d+\.\d+$/)
        .meta({
          description: 'Base TeamPass server version (major.minor.patch).',
          examples: ['3.2.1'],
        }),
      teampass_version_minor: z
        .string()
        .regex(/^\d+$/)
        .meta({ description: 'Final TeamPass release revision component.', examples: ['2'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
