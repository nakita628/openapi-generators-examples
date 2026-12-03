import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
        allowGoogleInternalDataSources: z
          .boolean()
          .meta({
            description:
              'Same configuration as in Check request, all statements checks will use same configurations.',
          })
          .exactOptional(),
        defaultRelation: z
          .string()
          .meta({
            description:
              'If specified, will be used in any given template statement that doesn’t specify a relation.',
          })
          .exactOptional(),
        defaultSource: AssetSchema.meta({
          description:
            'If specified, will be used in any given template statement that doesn’t specify a source.',
        }).exactOptional(),
        defaultTarget: AssetSchema.meta({
          description:
            'If specified, will be used in any given template statement that doesn’t specify a target.',
        }).exactOptional(),
        skipCacheLookup: z
          .boolean()
          .meta({
            description:
              'Same configuration as in Check request, all statements checks will use same configurations.',
          })
          .exactOptional(),
        statements: z
          .array(StatementTemplateSchema)
          .meta({
            description:
              'List of statements to check. For each statement, you can omit a field if the corresponding default_* field below was supplied. Minimum 1 statement; maximum 1,000 statements. Any additional statements will be ignored.',
          })
          .exactOptional(),
      }),
    )
    .output(BulkCheckResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssetlinksCheck: t.procedure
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
        relation: z.string().exactOptional(),
        'source.androidApp.certificate.sha256Fingerprint': z.string().exactOptional(),
        'source.androidApp.packageName': z.string().exactOptional(),
        'source.web.site': z.string().exactOptional(),
        'target.androidApp.certificate.sha256Fingerprint': z.string().exactOptional(),
        'target.androidApp.packageName': z.string().exactOptional(),
        'target.web.site': z.string().exactOptional(),
      }),
    )
    .output(CheckResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatementsList: t.procedure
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
        relation: z.string().exactOptional(),
        'source.androidApp.certificate.sha256Fingerprint': z.string().exactOptional(),
        'source.androidApp.packageName': z.string().exactOptional(),
        'source.web.site': z.string().exactOptional(),
      }),
    )
    .output(ListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
