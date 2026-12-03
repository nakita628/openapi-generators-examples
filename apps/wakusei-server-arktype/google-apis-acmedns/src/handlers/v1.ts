import { os } from '@orpc/server'
import { type } from 'arktype'
import { AcmeChallengeSetSchema, AcmeTxtRecordSchema } from '../components'

export const getV1AcmeChallengeSetsRootDomain = os
  .route({
    method: 'GET',
    path: '/v1/acmeChallengeSets/{rootDomain}',
    tags: ['acmeChallengeSets'],
    description:
      'Gets the ACME challenge set for a given domain name. Domain names must be provided in Punycode.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      rootDomain: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(AcmeChallengeSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AcmeChallengeSetsRootDomainRotateChallenges = os
  .route({
    method: 'POST',
    path: '/v1/acmeChallengeSets/{rootDomain}:rotateChallenges',
    tags: ['acmeChallengeSets'],
    description:
      'Rotate the ACME challenges for a given domain name. By default, removes any challenges that are older than 30 days. Domain names must be provided in Punycode.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      rootDomain: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'accessToken?': type('string').describe(
        'Required. ACME DNS access token. This is a base64 token secret that is procured from the Google Domains website. It authorizes ACME TXT record updates for a domain.',
      ),
      'keepExpiredRecords?': type('boolean').describe(
        'Keep records older than 30 days that were used for previous requests.',
      ),
      'recordsToAdd?': type(AcmeTxtRecordSchema)
        .array()
        .describe(
          'ACME TXT record challenges to add. Supports multiple challenges on the same FQDN.',
        ),
      'recordsToRemove?': type(AcmeTxtRecordSchema)
        .array()
        .describe('ACME TXT record challenges to remove.'),
    }),
  )
  .output(AcmeChallengeSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
