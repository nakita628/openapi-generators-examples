import { os } from '@orpc/server'
import { type } from 'arktype'

export const getMiscRefreshExtensionSettings = os
  .route({
    method: 'GET',
    path: '/misc/refreshExtensionSettings',
    summary: 'Get browser extension connection settings',
    successDescription: 'Browser extension connection settings',
  })
  .output(
    type({
      extension_fqdn: 'string',
      extension_key: 'string',
      extension_url: 'string',
      teampass_version: type('string')
        .and(/^\d+\.\d+\.\d+\.\d+$/)
        .describe(
          'Complete TeamPass server release version, refreshed independently of authentication.',
        ),
      teampass_version_major: type('string')
        .and(/^\d+\.\d+\.\d+$/)
        .describe('Base TeamPass server version (major.minor.patch).'),
      teampass_version_minor: type('string')
        .and(/^\d+$/)
        .describe('Final TeamPass release revision component.'),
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
    type({
      extension_fqdn: 'string',
      extension_key: 'string',
      extension_url: 'string',
      teampass_version: type('string')
        .and(/^\d+\.\d+\.\d+\.\d+$/)
        .describe(
          'Complete TeamPass server release version, refreshed independently of authentication.',
        ),
      teampass_version_major: type('string')
        .and(/^\d+\.\d+\.\d+$/)
        .describe('Base TeamPass server version (major.minor.patch).'),
      teampass_version_minor: type('string')
        .and(/^\d+$/)
        .describe('Final TeamPass release revision component.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
