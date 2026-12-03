import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { AcmeChallengeSetSchema, AcmeTxtRecordSchema } from './components'

export const contract = {
  getV1AcmeChallengeSetsRootDomain: oc
    .route({
      method: 'GET',
      path: '/v1/acmeChallengeSets/{rootDomain}',
      tags: ['acmeChallengeSets'],
      description:
        'Gets the ACME challenge set for a given domain name. Domain names must be provided in Punycode.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        rootDomain: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(AcmeChallengeSetSchema),
  postV1AcmeChallengeSetsRootDomainRotateChallenges: oc
    .route({
      method: 'POST',
      path: '/v1/acmeChallengeSets/{rootDomain}:rotateChallenges',
      tags: ['acmeChallengeSets'],
      description:
        'Rotate the ACME challenges for a given domain name. By default, removes any challenges that are older than 30 days. Domain names must be provided in Punycode.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        rootDomain: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        accessToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. ACME DNS access token. This is a base64 token secret that is procured from the Google Domains website. It authorizes ACME TXT record updates for a domain.',
            ),
          ),
        ),
        keepExpiredRecords: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Keep records older than 30 days that were used for previous requests.'),
          ),
        ),
        recordsToAdd: v.optional(
          v.pipe(
            v.array(AcmeTxtRecordSchema),
            v.description(
              'ACME TXT record challenges to add. Supports multiple challenges on the same FQDN.',
            ),
          ),
        ),
        recordsToRemove: v.optional(
          v.pipe(
            v.array(AcmeTxtRecordSchema),
            v.description('ACME TXT record challenges to remove.'),
          ),
        ),
      }),
    )
    .output(AcmeChallengeSetSchema),
}
