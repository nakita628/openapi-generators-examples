import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AcmeChallengeSetSchema, AcmeTxtRecordSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1AcmeChallengeSetsRootDomain: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        rootDomain: z.string(),
      }),
    )
    .output(AcmeChallengeSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AcmeChallengeSetsRootDomainRotateChallenges: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        rootDomain: z.string(),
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
    .output(AcmeChallengeSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
