import { os } from '@orpc/server'
import * as v from 'valibot'

export const getMiscRefreshExtensionSettings = os
  .route({
    method: 'GET',
    path: '/misc/refreshExtensionSettings',
    summary: 'Get browser extension connection settings',
    successDescription: 'Browser extension connection settings',
  })
  .output(
    v.object({
      extension_fqdn: v.string(),
      extension_key: v.string(),
      extension_url: v.string(),
      teampass_version: v.pipe(
        v.pipe(v.string(), v.regex(/^\d+\.\d+\.\d+\.\d+$/)),
        v.description(
          'Complete TeamPass server release version, refreshed independently of authentication.',
        ),
        v.metadata({ examples: ['3.2.1.2'] }),
      ),
      teampass_version_major: v.pipe(
        v.pipe(v.string(), v.regex(/^\d+\.\d+\.\d+$/)),
        v.description('Base TeamPass server version (major.minor.patch).'),
        v.metadata({ examples: ['3.2.1'] }),
      ),
      teampass_version_minor: v.pipe(
        v.pipe(v.string(), v.regex(/^\d+$/)),
        v.description('Final TeamPass release revision component.'),
        v.metadata({ examples: ['2'] }),
      ),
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
    v.object({
      extension_fqdn: v.string(),
      extension_key: v.string(),
      extension_url: v.string(),
      teampass_version: v.pipe(
        v.pipe(v.string(), v.regex(/^\d+\.\d+\.\d+\.\d+$/)),
        v.description(
          'Complete TeamPass server release version, refreshed independently of authentication.',
        ),
        v.metadata({ examples: ['3.2.1.2'] }),
      ),
      teampass_version_major: v.pipe(
        v.pipe(v.string(), v.regex(/^\d+\.\d+\.\d+$/)),
        v.description('Base TeamPass server version (major.minor.patch).'),
        v.metadata({ examples: ['3.2.1'] }),
      ),
      teampass_version_minor: v.pipe(
        v.pipe(v.string(), v.regex(/^\d+$/)),
        v.description('Final TeamPass release revision component.'),
        v.metadata({ examples: ['2'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
