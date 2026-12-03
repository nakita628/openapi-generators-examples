import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          allowGoogleInternalDataSources: v.pipe(
            v.boolean(),
            v.description(
              'Same configuration as in Check request, all statements checks will use same configurations.',
            ),
          ),
          defaultRelation: v.pipe(
            v.string(),
            v.description(
              'If specified, will be used in any given template statement that doesn’t specify a relation.',
            ),
          ),
          defaultSource: v.pipe(
            AssetSchema,
            v.description(
              'If specified, will be used in any given template statement that doesn’t specify a source.',
            ),
          ),
          defaultTarget: v.pipe(
            AssetSchema,
            v.description(
              'If specified, will be used in any given template statement that doesn’t specify a target.',
            ),
          ),
          skipCacheLookup: v.pipe(
            v.boolean(),
            v.description(
              'Same configuration as in Check request, all statements checks will use same configurations.',
            ),
          ),
          statements: v.pipe(
            v.array(StatementTemplateSchema),
            v.description(
              'List of statements to check. For each statement, you can omit a field if the corresponding default_* field below was supplied. Minimum 1 statement; maximum 1,000 statements. Any additional statements will be ignored.',
            ),
          ),
        }),
      ),
    )
    .output(BulkCheckResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssetlinksCheck: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          relation: v.string(),
          'source.androidApp.certificate.sha256Fingerprint': v.string(),
          'source.androidApp.packageName': v.string(),
          'source.web.site': v.string(),
          'target.androidApp.certificate.sha256Fingerprint': v.string(),
          'target.androidApp.packageName': v.string(),
          'target.web.site': v.string(),
        }),
      ),
    )
    .output(CheckResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatementsList: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          relation: v.string(),
          'source.androidApp.certificate.sha256Fingerprint': v.string(),
          'source.androidApp.packageName': v.string(),
          'source.web.site': v.string(),
        }),
      ),
    )
    .output(ListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
