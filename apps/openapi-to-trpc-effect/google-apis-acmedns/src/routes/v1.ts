import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AcmeChallengeSetSchema, AcmeTxtRecordSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1AcmeChallengeSetsRootDomain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          rootDomain: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AcmeChallengeSetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AcmeChallengeSetsRootDomainRotateChallenges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          rootDomain: Schema.String,
          accessToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. ACME DNS access token. This is a base64 token secret that is procured from the Google Domains website. It authorizes ACME TXT record updates for a domain.',
            }),
          ),
          keepExpiredRecords: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Keep records older than 30 days that were used for previous requests.',
            }),
          ),
          recordsToAdd: Schema.optionalKey(
            Schema.Array(AcmeTxtRecordSchema).annotate({
              description:
                'ACME TXT record challenges to add. Supports multiple challenges on the same FQDN.',
            }),
          ),
          recordsToRemove: Schema.optionalKey(
            Schema.Array(AcmeTxtRecordSchema).annotate({
              description: 'ACME TXT record challenges to remove.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AcmeChallengeSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
