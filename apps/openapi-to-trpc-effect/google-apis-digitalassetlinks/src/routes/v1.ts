import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssetSchema,
  BulkCheckResponseSchema,
  CheckResponseSchema,
  ListResponseSchema,
  StatementTemplateSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1AssetlinksBulkCheck: t.procedure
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
          allowGoogleInternalDataSources: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Same configuration as in Check request, all statements checks will use same configurations.',
            }),
          ),
          defaultRelation: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If specified, will be used in any given template statement that doesn’t specify a relation.',
            }),
          ),
          defaultSource: Schema.optionalKey(
            AssetSchema.annotate({
              description:
                'If specified, will be used in any given template statement that doesn’t specify a source.',
            }),
          ),
          defaultTarget: Schema.optionalKey(
            AssetSchema.annotate({
              description:
                'If specified, will be used in any given template statement that doesn’t specify a target.',
            }),
          ),
          skipCacheLookup: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Same configuration as in Check request, all statements checks will use same configurations.',
            }),
          ),
          statements: Schema.optionalKey(
            Schema.Array(StatementTemplateSchema).annotate({
              description:
                'List of statements to check. For each statement, you can omit a field if the corresponding default_* field below was supplied. Minimum 1 statement; maximum 1,000 statements. Any additional statements will be ignored.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkCheckResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssetlinksCheck: t.procedure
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
          relation: Schema.optionalKey(Schema.String),
          'source.androidApp.certificate.sha256Fingerprint': Schema.optionalKey(Schema.String),
          'source.androidApp.packageName': Schema.optionalKey(Schema.String),
          'source.web.site': Schema.optionalKey(Schema.String),
          'target.androidApp.certificate.sha256Fingerprint': Schema.optionalKey(Schema.String),
          'target.androidApp.packageName': Schema.optionalKey(Schema.String),
          'target.web.site': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatementsList: t.procedure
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
          relation: Schema.optionalKey(Schema.String),
          'source.androidApp.certificate.sha256Fingerprint': Schema.optionalKey(Schema.String),
          'source.androidApp.packageName': Schema.optionalKey(Schema.String),
          'source.web.site': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
