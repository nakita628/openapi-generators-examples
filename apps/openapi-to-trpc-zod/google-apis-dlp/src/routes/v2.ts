import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GooglePrivacyDlpV2ByteContentItemSchema,
  GooglePrivacyDlpV2ContentItemSchema,
  GooglePrivacyDlpV2DeidentifyConfigSchema,
  GooglePrivacyDlpV2DeidentifyContentResponseSchema,
  GooglePrivacyDlpV2DeidentifyTemplateSchema,
  GooglePrivacyDlpV2DlpJobSchema,
  GooglePrivacyDlpV2HybridContentItemSchema,
  GooglePrivacyDlpV2HybridInspectResponseSchema,
  GooglePrivacyDlpV2ImageRedactionConfigSchema,
  GooglePrivacyDlpV2InspectConfigSchema,
  GooglePrivacyDlpV2InspectContentResponseSchema,
  GooglePrivacyDlpV2InspectJobConfigSchema,
  GooglePrivacyDlpV2InspectTemplateSchema,
  GooglePrivacyDlpV2JobTriggerSchema,
  GooglePrivacyDlpV2ListDeidentifyTemplatesResponseSchema,
  GooglePrivacyDlpV2ListDlpJobsResponseSchema,
  GooglePrivacyDlpV2ListInfoTypesResponseSchema,
  GooglePrivacyDlpV2ListInspectTemplatesResponseSchema,
  GooglePrivacyDlpV2ListJobTriggersResponseSchema,
  GooglePrivacyDlpV2ListStoredInfoTypesResponseSchema,
  GooglePrivacyDlpV2RedactImageResponseSchema,
  GooglePrivacyDlpV2ReidentifyContentResponseSchema,
  GooglePrivacyDlpV2RiskAnalysisJobConfigSchema,
  GooglePrivacyDlpV2StoredInfoTypeConfigSchema,
  GooglePrivacyDlpV2StoredInfoTypeSchema,
  GoogleProtobufEmptySchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2InfoTypes: t.procedure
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
        filter: z.string().exactOptional(),
        languageCode: z.string().exactOptional(),
        locationId: z.string().exactOptional(),
        parent: z.string().exactOptional(),
      }),
    )
    .output(GooglePrivacyDlpV2ListInfoTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Name: t.procedure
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
        name: z.string(),
      }),
    )
    .output(GooglePrivacyDlpV2StoredInfoTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2Name: t.procedure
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
        name: z.string(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2Name: t.procedure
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
        name: z.string(),
        config: GooglePrivacyDlpV2StoredInfoTypeConfigSchema.meta({
          description:
            'Updated configuration for the storedInfoType. If not provided, a new version of the storedInfoType will be created with the existing configuration.',
        }).exactOptional(),
        updateMask: z
          .string()
          .meta({ description: 'Mask to control which fields get updated.' })
          .exactOptional(),
      }),
    )
    .output(GooglePrivacyDlpV2StoredInfoTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameActivate: t.procedure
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
        name: z.string(),
      }),
    )
    .output(GooglePrivacyDlpV2DlpJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameCancel: t.procedure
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
        name: z.string(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameFinish: t.procedure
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
        name: z.string(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameHybridInspect: t.procedure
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
        name: z.string(),
        hybridItem: GooglePrivacyDlpV2HybridContentItemSchema.meta({
          description: 'The item to inspect.',
        }).exactOptional(),
      }),
    )
    .output(GooglePrivacyDlpV2HybridInspectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentContentDeidentify: t.procedure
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
        parent: z.string(),
        deidentifyConfig: GooglePrivacyDlpV2DeidentifyConfigSchema.meta({
          description:
            'Configuration for the de-identification of the content item. Items specified here will override the template referenced by the deidentify_template_name argument.',
        }).exactOptional(),
        deidentifyTemplateName: z
          .string()
          .meta({
            description:
              'Template to use. Any configuration directly specified in deidentify_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
          })
          .exactOptional(),
        inspectConfig: GooglePrivacyDlpV2InspectConfigSchema.meta({
          description:
            'Configuration for the inspector. Items specified here will override the template referenced by the inspect_template_name argument.',
        }).exactOptional(),
        inspectTemplateName: z
          .string()
          .meta({
            description:
              'Template to use. Any configuration directly specified in inspect_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
          })
          .exactOptional(),
        item: GooglePrivacyDlpV2ContentItemSchema.meta({
          description:
            'The item to de-identify. Will be treated as text. This value must be of type Table if your deidentify_config is a RecordTransformations object.',
        }).exactOptional(),
        locationId: z
          .string()
          .meta({ description: 'Deprecated. This field has no effect.' })
          .exactOptional(),
      }),
    )
    .output(GooglePrivacyDlpV2DeidentifyContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentContentInspect: t.procedure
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
        parent: z.string(),
        inspectConfig: GooglePrivacyDlpV2InspectConfigSchema.meta({
          description:
            'Configuration for the inspector. What specified here will override the template referenced by the inspect_template_name argument.',
        }).exactOptional(),
        inspectTemplateName: z
          .string()
          .meta({
            description:
              'Template to use. Any configuration directly specified in inspect_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
          })
          .exactOptional(),
        item: GooglePrivacyDlpV2ContentItemSchema.meta({
          description: 'The item to inspect.',
        }).exactOptional(),
        locationId: z
          .string()
          .meta({ description: 'Deprecated. This field has no effect.' })
          .exactOptional(),
      }),
    )
    .output(GooglePrivacyDlpV2InspectContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentContentReidentify: t.procedure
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
        parent: z.string(),
        inspectConfig: GooglePrivacyDlpV2InspectConfigSchema.meta({
          description: 'Configuration for the inspector.',
        }).exactOptional(),
        inspectTemplateName: z
          .string()
          .meta({
            description:
              'Template to use. Any configuration directly specified in `inspect_config` will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
          })
          .exactOptional(),
        item: GooglePrivacyDlpV2ContentItemSchema.meta({
          description: 'The item to re-identify. Will be treated as text.',
        }).exactOptional(),
        locationId: z
          .string()
          .meta({ description: 'Deprecated. This field has no effect.' })
          .exactOptional(),
        reidentifyConfig: GooglePrivacyDlpV2DeidentifyConfigSchema.meta({
          description:
            'Configuration for the re-identification of the content item. This field shares the same proto message type that is used for de-identification, however its usage here is for the reversal of the previous de-identification. Re-identification is performed by examining the transformations used to de-identify the items and executing the reverse. This requires that only reversible transformations be provided here. The reversible transformations are: - `CryptoDeterministicConfig` - `CryptoReplaceFfxFpeConfig`',
        }).exactOptional(),
        reidentifyTemplateName: z
          .string()
          .meta({
            description:
              'Template to use. References an instance of `DeidentifyTemplate`. Any configuration directly specified in `reidentify_config` or `inspect_config` will override those set in the template. The `DeidentifyTemplate` used must include only reversible transformations. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
          })
          .exactOptional(),
      }),
    )
    .output(GooglePrivacyDlpV2ReidentifyContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentDeidentifyTemplates: t.procedure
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
        parent: z.string(),
        locationId: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GooglePrivacyDlpV2ListDeidentifyTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentDeidentifyTemplates: t.procedure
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
        parent: z.string(),
        deidentifyTemplate: GooglePrivacyDlpV2DeidentifyTemplateSchema.meta({
          description: 'Required. The DeidentifyTemplate to create.',
        }).exactOptional(),
        locationId: z
          .string()
          .meta({ description: 'Deprecated. This field has no effect.' })
          .exactOptional(),
        templateId: z
          .string()
          .meta({
            description:
              'The template id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
          })
          .exactOptional(),
      }),
    )
    .output(GooglePrivacyDlpV2DeidentifyTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentDlpJobs: t.procedure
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
        parent: z.string(),
        filter: z.string().exactOptional(),
        locationId: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        type: z
          .enum(['DLP_JOB_TYPE_UNSPECIFIED', 'INSPECT_JOB', 'RISK_ANALYSIS_JOB'])
          .exactOptional(),
      }),
    )
    .output(GooglePrivacyDlpV2ListDlpJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentDlpJobs: t.procedure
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
        parent: z.string(),
        inspectJob: GooglePrivacyDlpV2InspectJobConfigSchema.meta({
          description: 'An inspection job scans a storage repository for InfoTypes.',
        }).exactOptional(),
        jobId: z
          .string()
          .meta({
            description:
              'The job id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
          })
          .exactOptional(),
        locationId: z
          .string()
          .meta({ description: 'Deprecated. This field has no effect.' })
          .exactOptional(),
        riskJob: GooglePrivacyDlpV2RiskAnalysisJobConfigSchema.meta({
          description:
            'A risk analysis job calculates re-identification risk metrics for a BigQuery table.',
        }).exactOptional(),
      }),
    )
    .output(GooglePrivacyDlpV2DlpJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentImageRedact: t.procedure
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
        parent: z.string(),
        byteItem: GooglePrivacyDlpV2ByteContentItemSchema.meta({
          description: 'The content must be PNG, JPEG, SVG or BMP.',
        }).exactOptional(),
        imageRedactionConfigs: z
          .array(GooglePrivacyDlpV2ImageRedactionConfigSchema)
          .meta({
            description: 'The configuration for specifying what content to redact from images.',
          })
          .exactOptional(),
        includeFindings: z
          .boolean()
          .meta({
            description:
              'Whether the response should include findings along with the redacted image.',
          })
          .exactOptional(),
        inspectConfig: GooglePrivacyDlpV2InspectConfigSchema.meta({
          description: 'Configuration for the inspector.',
        }).exactOptional(),
        locationId: z
          .string()
          .meta({ description: 'Deprecated. This field has no effect.' })
          .exactOptional(),
      }),
    )
    .output(GooglePrivacyDlpV2RedactImageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentInfoTypes: t.procedure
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
        parent: z.string(),
        filter: z.string().exactOptional(),
        languageCode: z.string().exactOptional(),
        locationId: z.string().exactOptional(),
      }),
    )
    .output(GooglePrivacyDlpV2ListInfoTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentInspectTemplates: t.procedure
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
        parent: z.string(),
        locationId: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GooglePrivacyDlpV2ListInspectTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentInspectTemplates: t.procedure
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
        parent: z.string(),
        inspectTemplate: GooglePrivacyDlpV2InspectTemplateSchema.meta({
          description: 'Required. The InspectTemplate to create.',
        }).exactOptional(),
        locationId: z
          .string()
          .meta({ description: 'Deprecated. This field has no effect.' })
          .exactOptional(),
        templateId: z
          .string()
          .meta({
            description:
              'The template id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
          })
          .exactOptional(),
      }),
    )
    .output(GooglePrivacyDlpV2InspectTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentJobTriggers: t.procedure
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
        parent: z.string(),
        filter: z.string().exactOptional(),
        locationId: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        type: z
          .enum(['DLP_JOB_TYPE_UNSPECIFIED', 'INSPECT_JOB', 'RISK_ANALYSIS_JOB'])
          .exactOptional(),
      }),
    )
    .output(GooglePrivacyDlpV2ListJobTriggersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentJobTriggers: t.procedure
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
        parent: z.string(),
        jobTrigger: GooglePrivacyDlpV2JobTriggerSchema.meta({
          description: 'Required. The JobTrigger to create.',
        }).exactOptional(),
        locationId: z
          .string()
          .meta({ description: 'Deprecated. This field has no effect.' })
          .exactOptional(),
        triggerId: z
          .string()
          .meta({
            description:
              'The trigger id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
          })
          .exactOptional(),
      }),
    )
    .output(GooglePrivacyDlpV2JobTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentStoredInfoTypes: t.procedure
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
        parent: z.string(),
        locationId: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GooglePrivacyDlpV2ListStoredInfoTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentStoredInfoTypes: t.procedure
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
        parent: z.string(),
        config: GooglePrivacyDlpV2StoredInfoTypeConfigSchema.meta({
          description: 'Required. Configuration of the storedInfoType to create.',
        }).exactOptional(),
        locationId: z
          .string()
          .meta({ description: 'Deprecated. This field has no effect.' })
          .exactOptional(),
        storedInfoTypeId: z
          .string()
          .meta({
            description:
              'The storedInfoType ID can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
          })
          .exactOptional(),
      }),
    )
    .output(GooglePrivacyDlpV2StoredInfoTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
