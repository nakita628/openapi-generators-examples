import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AcmeChallengeSetSchema, AcmeTxtRecordSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1AcmeChallengeSetsRootDomain: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        rootDomain: v.string(),
      }),
    )
    .output(AcmeChallengeSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AcmeChallengeSetsRootDomainRotateChallenges: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        rootDomain: v.string(),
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
    .output(AcmeChallengeSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
