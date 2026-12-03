import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
          filter: v.string(),
          languageCode: v.string(),
          locationId: v.string(),
          parent: v.string(),
        }),
      ),
    )
    .output(GooglePrivacyDlpV2ListInfoTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Name: t.procedure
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
        name: v.string(),
      }),
    )
    .output(GooglePrivacyDlpV2StoredInfoTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2Name: t.procedure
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
        name: v.string(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2Name: t.procedure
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
        name: v.string(),
        config: v.optional(
          v.pipe(
            GooglePrivacyDlpV2StoredInfoTypeConfigSchema,
            v.description(
              'Updated configuration for the storedInfoType. If not provided, a new version of the storedInfoType will be created with the existing configuration.',
            ),
          ),
        ),
        updateMask: v.optional(
          v.pipe(v.string(), v.description('Mask to control which fields get updated.')),
        ),
      }),
    )
    .output(GooglePrivacyDlpV2StoredInfoTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameActivate: t.procedure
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
        name: v.string(),
      }),
    )
    .output(GooglePrivacyDlpV2DlpJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameCancel: t.procedure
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
        name: v.string(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameFinish: t.procedure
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
        name: v.string(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameHybridInspect: t.procedure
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
        name: v.string(),
        hybridItem: v.optional(
          v.pipe(GooglePrivacyDlpV2HybridContentItemSchema, v.description('The item to inspect.')),
        ),
      }),
    )
    .output(GooglePrivacyDlpV2HybridInspectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentContentDeidentify: t.procedure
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
        parent: v.string(),
        deidentifyConfig: v.optional(
          v.pipe(
            GooglePrivacyDlpV2DeidentifyConfigSchema,
            v.description(
              'Configuration for the de-identification of the content item. Items specified here will override the template referenced by the deidentify_template_name argument.',
            ),
          ),
        ),
        deidentifyTemplateName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Template to use. Any configuration directly specified in deidentify_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
            ),
          ),
        ),
        inspectConfig: v.optional(
          v.pipe(
            GooglePrivacyDlpV2InspectConfigSchema,
            v.description(
              'Configuration for the inspector. Items specified here will override the template referenced by the inspect_template_name argument.',
            ),
          ),
        ),
        inspectTemplateName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Template to use. Any configuration directly specified in inspect_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
            ),
          ),
        ),
        item: v.optional(
          v.pipe(
            GooglePrivacyDlpV2ContentItemSchema,
            v.description(
              'The item to de-identify. Will be treated as text. This value must be of type Table if your deidentify_config is a RecordTransformations object.',
            ),
          ),
        ),
        locationId: v.optional(
          v.pipe(v.string(), v.description('Deprecated. This field has no effect.')),
        ),
      }),
    )
    .output(GooglePrivacyDlpV2DeidentifyContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentContentInspect: t.procedure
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
        parent: v.string(),
        inspectConfig: v.optional(
          v.pipe(
            GooglePrivacyDlpV2InspectConfigSchema,
            v.description(
              'Configuration for the inspector. What specified here will override the template referenced by the inspect_template_name argument.',
            ),
          ),
        ),
        inspectTemplateName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Template to use. Any configuration directly specified in inspect_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
            ),
          ),
        ),
        item: v.optional(
          v.pipe(GooglePrivacyDlpV2ContentItemSchema, v.description('The item to inspect.')),
        ),
        locationId: v.optional(
          v.pipe(v.string(), v.description('Deprecated. This field has no effect.')),
        ),
      }),
    )
    .output(GooglePrivacyDlpV2InspectContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentContentReidentify: t.procedure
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
        parent: v.string(),
        inspectConfig: v.optional(
          v.pipe(
            GooglePrivacyDlpV2InspectConfigSchema,
            v.description('Configuration for the inspector.'),
          ),
        ),
        inspectTemplateName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Template to use. Any configuration directly specified in `inspect_config` will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
            ),
          ),
        ),
        item: v.optional(
          v.pipe(
            GooglePrivacyDlpV2ContentItemSchema,
            v.description('The item to re-identify. Will be treated as text.'),
          ),
        ),
        locationId: v.optional(
          v.pipe(v.string(), v.description('Deprecated. This field has no effect.')),
        ),
        reidentifyConfig: v.optional(
          v.pipe(
            GooglePrivacyDlpV2DeidentifyConfigSchema,
            v.description(
              'Configuration for the re-identification of the content item. This field shares the same proto message type that is used for de-identification, however its usage here is for the reversal of the previous de-identification. Re-identification is performed by examining the transformations used to de-identify the items and executing the reverse. This requires that only reversible transformations be provided here. The reversible transformations are: - `CryptoDeterministicConfig` - `CryptoReplaceFfxFpeConfig`',
            ),
          ),
        ),
        reidentifyTemplateName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Template to use. References an instance of `DeidentifyTemplate`. Any configuration directly specified in `reidentify_config` or `inspect_config` will override those set in the template. The `DeidentifyTemplate` used must include only reversible transformations. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
            ),
          ),
        ),
      }),
    )
    .output(GooglePrivacyDlpV2ReidentifyContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentDeidentifyTemplates: t.procedure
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
        parent: v.string(),
        locationId: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GooglePrivacyDlpV2ListDeidentifyTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentDeidentifyTemplates: t.procedure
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
        parent: v.string(),
        deidentifyTemplate: v.optional(
          v.pipe(
            GooglePrivacyDlpV2DeidentifyTemplateSchema,
            v.description('Required. The DeidentifyTemplate to create.'),
          ),
        ),
        locationId: v.optional(
          v.pipe(v.string(), v.description('Deprecated. This field has no effect.')),
        ),
        templateId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The template id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
            ),
          ),
        ),
      }),
    )
    .output(GooglePrivacyDlpV2DeidentifyTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentDlpJobs: t.procedure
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
        parent: v.string(),
        filter: v.optional(v.string()),
        locationId: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        type: v.optional(
          v.picklist(['DLP_JOB_TYPE_UNSPECIFIED', 'INSPECT_JOB', 'RISK_ANALYSIS_JOB']),
        ),
      }),
    )
    .output(GooglePrivacyDlpV2ListDlpJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentDlpJobs: t.procedure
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
        parent: v.string(),
        inspectJob: v.optional(
          v.pipe(
            GooglePrivacyDlpV2InspectJobConfigSchema,
            v.description('An inspection job scans a storage repository for InfoTypes.'),
          ),
        ),
        jobId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The job id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
            ),
          ),
        ),
        locationId: v.optional(
          v.pipe(v.string(), v.description('Deprecated. This field has no effect.')),
        ),
        riskJob: v.optional(
          v.pipe(
            GooglePrivacyDlpV2RiskAnalysisJobConfigSchema,
            v.description(
              'A risk analysis job calculates re-identification risk metrics for a BigQuery table.',
            ),
          ),
        ),
      }),
    )
    .output(GooglePrivacyDlpV2DlpJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentImageRedact: t.procedure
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
        parent: v.string(),
        byteItem: v.optional(
          v.pipe(
            GooglePrivacyDlpV2ByteContentItemSchema,
            v.description('The content must be PNG, JPEG, SVG or BMP.'),
          ),
        ),
        imageRedactionConfigs: v.optional(
          v.pipe(
            v.array(GooglePrivacyDlpV2ImageRedactionConfigSchema),
            v.description('The configuration for specifying what content to redact from images.'),
          ),
        ),
        includeFindings: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the response should include findings along with the redacted image.',
            ),
          ),
        ),
        inspectConfig: v.optional(
          v.pipe(
            GooglePrivacyDlpV2InspectConfigSchema,
            v.description('Configuration for the inspector.'),
          ),
        ),
        locationId: v.optional(
          v.pipe(v.string(), v.description('Deprecated. This field has no effect.')),
        ),
      }),
    )
    .output(GooglePrivacyDlpV2RedactImageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentInfoTypes: t.procedure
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
        parent: v.string(),
        filter: v.optional(v.string()),
        languageCode: v.optional(v.string()),
        locationId: v.optional(v.string()),
      }),
    )
    .output(GooglePrivacyDlpV2ListInfoTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentInspectTemplates: t.procedure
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
        parent: v.string(),
        locationId: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GooglePrivacyDlpV2ListInspectTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentInspectTemplates: t.procedure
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
        parent: v.string(),
        inspectTemplate: v.optional(
          v.pipe(
            GooglePrivacyDlpV2InspectTemplateSchema,
            v.description('Required. The InspectTemplate to create.'),
          ),
        ),
        locationId: v.optional(
          v.pipe(v.string(), v.description('Deprecated. This field has no effect.')),
        ),
        templateId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The template id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
            ),
          ),
        ),
      }),
    )
    .output(GooglePrivacyDlpV2InspectTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentJobTriggers: t.procedure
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
        parent: v.string(),
        filter: v.optional(v.string()),
        locationId: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        type: v.optional(
          v.picklist(['DLP_JOB_TYPE_UNSPECIFIED', 'INSPECT_JOB', 'RISK_ANALYSIS_JOB']),
        ),
      }),
    )
    .output(GooglePrivacyDlpV2ListJobTriggersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentJobTriggers: t.procedure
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
        parent: v.string(),
        jobTrigger: v.optional(
          v.pipe(
            GooglePrivacyDlpV2JobTriggerSchema,
            v.description('Required. The JobTrigger to create.'),
          ),
        ),
        locationId: v.optional(
          v.pipe(v.string(), v.description('Deprecated. This field has no effect.')),
        ),
        triggerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The trigger id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
            ),
          ),
        ),
      }),
    )
    .output(GooglePrivacyDlpV2JobTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentStoredInfoTypes: t.procedure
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
        parent: v.string(),
        locationId: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GooglePrivacyDlpV2ListStoredInfoTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentStoredInfoTypes: t.procedure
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
        parent: v.string(),
        config: v.optional(
          v.pipe(
            GooglePrivacyDlpV2StoredInfoTypeConfigSchema,
            v.description('Required. Configuration of the storedInfoType to create.'),
          ),
        ),
        locationId: v.optional(
          v.pipe(v.string(), v.description('Deprecated. This field has no effect.')),
        ),
        storedInfoTypeId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The storedInfoType ID can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
            ),
          ),
        ),
      }),
    )
    .output(GooglePrivacyDlpV2StoredInfoTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
