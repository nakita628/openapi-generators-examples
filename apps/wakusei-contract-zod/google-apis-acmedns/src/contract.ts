import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        rootDomain: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        rootDomain: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accessToken: z
          .string()
          .meta({
            description:
              'Required. ACME DNS access token. This is a base64 token secret that is procured from the Google Domains website. It authorizes ACME TXT record updates for a domain.',
          })
          .exactOptional(),
        keepExpiredRecords: z
          .boolean()
          .meta({
            description: 'Keep records older than 30 days that were used for previous requests.',
          })
          .exactOptional(),
        recordsToAdd: z
          .array(AcmeTxtRecordSchema)
          .meta({
            description:
              'ACME TXT record challenges to add. Supports multiple challenges on the same FQDN.',
          })
          .exactOptional(),
        recordsToRemove: z
          .array(AcmeTxtRecordSchema)
          .meta({ description: 'ACME TXT record challenges to remove.' })
          .exactOptional(),
      }),
    )
    .output(AcmeChallengeSetSchema),
}
