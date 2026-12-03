import { os } from '@orpc/server'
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

export const getV2InfoTypes = os
  .route({
    method: 'GET',
    path: '/v2/infoTypes',
    tags: ['infoTypes'],
    description:
      'Returns a list of the sensitive information types that DLP API supports. See https://cloud.google.com/dlp/docs/infotypes-reference to learn more.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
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
      filter: z.string().exactOptional(),
      languageCode: z.string().exactOptional(),
      locationId: z.string().exactOptional(),
      parent: z.string().exactOptional(),
    }),
  )
  .output(GooglePrivacyDlpV2ListInfoTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Name = os
  .route({
    method: 'GET',
    path: '/v2/{name}',
    tags: ['projects'],
    description:
      'Gets a stored infoType. See https://cloud.google.com/dlp/docs/creating-stored-infotypes to learn more.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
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
  .output(GooglePrivacyDlpV2StoredInfoTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2Name = os
  .route({
    method: 'DELETE',
    path: '/v2/{name}',
    tags: ['projects'],
    description:
      'Deletes a stored infoType. See https://cloud.google.com/dlp/docs/creating-stored-infotypes to learn more.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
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
  .output(GoogleProtobufEmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2Name = os
  .route({
    method: 'PATCH',
    path: '/v2/{name}',
    tags: ['projects'],
    description:
      'Updates the stored infoType by creating a new version. The existing version will continue to be used until the new version is ready. See https://cloud.google.com/dlp/docs/creating-stored-infotypes to learn more.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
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
      config: GooglePrivacyDlpV2StoredInfoTypeConfigSchema.exactOptional(),
      updateMask: z
        .string()
        .meta({ description: 'Mask to control which fields get updated.' })
        .exactOptional(),
    }),
  )
  .output(GooglePrivacyDlpV2StoredInfoTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2NameActivate = os
  .route({
    method: 'POST',
    path: '/v2/{name}:activate',
    tags: ['projects'],
    description:
      'Activate a job trigger. Causes the immediate execute of a trigger instead of waiting on the trigger event to occur.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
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
  .output(GooglePrivacyDlpV2DlpJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2NameCancel = os
  .route({
    method: 'POST',
    path: '/v2/{name}:cancel',
    tags: ['projects'],
    description:
      'Starts asynchronous cancellation on a long-running DlpJob. The server makes a best effort to cancel the DlpJob, but success is not guaranteed. See https://cloud.google.com/dlp/docs/inspecting-storage and https://cloud.google.com/dlp/docs/compute-risk-analysis to learn more.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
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
  .output(GoogleProtobufEmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2NameFinish = os
  .route({
    method: 'POST',
    path: '/v2/{name}:finish',
    tags: ['projects'],
    description:
      'Finish a running hybrid DlpJob. Triggers the finalization steps and running of any enabled actions that have not yet run.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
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
  .output(GoogleProtobufEmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2NameHybridInspect = os
  .route({
    method: 'POST',
    path: '/v2/{name}:hybridInspect',
    tags: ['projects'],
    description:
      'Inspect hybrid content and store findings to a trigger. The inspection will be processed asynchronously. To review the findings monitor the jobs within the trigger.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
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
      hybridItem: GooglePrivacyDlpV2HybridContentItemSchema.exactOptional(),
    }),
  )
  .output(GooglePrivacyDlpV2HybridInspectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ParentContentDeidentify = os
  .route({
    method: 'POST',
    path: '/v2/{parent}/content:deidentify',
    tags: ['projects'],
    description:
      'De-identifies potentially sensitive info from a ContentItem. This method has limits on input size and output size. See https://cloud.google.com/dlp/docs/deidentify-sensitive-data to learn more. When no InfoTypes or CustomInfoTypes are specified in this request, the system will automatically choose what detectors to run. By default this may be all types, but may change over time as detectors are updated.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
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
      deidentifyConfig: GooglePrivacyDlpV2DeidentifyConfigSchema.exactOptional(),
      deidentifyTemplateName: z
        .string()
        .meta({
          description:
            'Template to use. Any configuration directly specified in deidentify_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
        })
        .exactOptional(),
      inspectConfig: GooglePrivacyDlpV2InspectConfigSchema.exactOptional(),
      inspectTemplateName: z
        .string()
        .meta({
          description:
            'Template to use. Any configuration directly specified in inspect_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
        })
        .exactOptional(),
      item: GooglePrivacyDlpV2ContentItemSchema.exactOptional(),
      locationId: z
        .string()
        .meta({ description: 'Deprecated. This field has no effect.' })
        .exactOptional(),
    }),
  )
  .output(GooglePrivacyDlpV2DeidentifyContentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ParentContentInspect = os
  .route({
    method: 'POST',
    path: '/v2/{parent}/content:inspect',
    tags: ['projects'],
    description:
      'Finds potentially sensitive info in content. This method has limits on input size, processing time, and output size. When no InfoTypes or CustomInfoTypes are specified in this request, the system will automatically choose what detectors to run. By default this may be all types, but may change over time as detectors are updated. For how to guides, see https://cloud.google.com/dlp/docs/inspecting-images and https://cloud.google.com/dlp/docs/inspecting-text,',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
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
      inspectConfig: GooglePrivacyDlpV2InspectConfigSchema.exactOptional(),
      inspectTemplateName: z
        .string()
        .meta({
          description:
            'Template to use. Any configuration directly specified in inspect_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
        })
        .exactOptional(),
      item: GooglePrivacyDlpV2ContentItemSchema.exactOptional(),
      locationId: z
        .string()
        .meta({ description: 'Deprecated. This field has no effect.' })
        .exactOptional(),
    }),
  )
  .output(GooglePrivacyDlpV2InspectContentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ParentContentReidentify = os
  .route({
    method: 'POST',
    path: '/v2/{parent}/content:reidentify',
    tags: ['projects'],
    description:
      'Re-identifies content that has been de-identified. See https://cloud.google.com/dlp/docs/pseudonymization#re-identification_in_free_text_code_example to learn more.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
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
      inspectConfig: GooglePrivacyDlpV2InspectConfigSchema.exactOptional(),
      inspectTemplateName: z
        .string()
        .meta({
          description:
            'Template to use. Any configuration directly specified in `inspect_config` will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
        })
        .exactOptional(),
      item: GooglePrivacyDlpV2ContentItemSchema.exactOptional(),
      locationId: z
        .string()
        .meta({ description: 'Deprecated. This field has no effect.' })
        .exactOptional(),
      reidentifyConfig: GooglePrivacyDlpV2DeidentifyConfigSchema.exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ParentDeidentifyTemplates = os
  .route({
    method: 'GET',
    path: '/v2/{parent}/deidentifyTemplates',
    tags: ['projects'],
    description:
      'Lists DeidentifyTemplates. See https://cloud.google.com/dlp/docs/creating-templates-deid to learn more.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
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
      locationId: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(GooglePrivacyDlpV2ListDeidentifyTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ParentDeidentifyTemplates = os
  .route({
    method: 'POST',
    path: '/v2/{parent}/deidentifyTemplates',
    tags: ['projects'],
    description:
      'Creates a DeidentifyTemplate for reusing frequently used configuration for de-identifying content, images, and storage. See https://cloud.google.com/dlp/docs/creating-templates-deid to learn more.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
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
      deidentifyTemplate: GooglePrivacyDlpV2DeidentifyTemplateSchema.exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ParentDlpJobs = os
  .route({
    method: 'GET',
    path: '/v2/{parent}/dlpJobs',
    tags: ['projects'],
    description:
      'Lists DlpJobs that match the specified filter in the request. See https://cloud.google.com/dlp/docs/inspecting-storage and https://cloud.google.com/dlp/docs/compute-risk-analysis to learn more.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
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
      filter: z.string().exactOptional(),
      locationId: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      type: z
        .enum(['DLP_JOB_TYPE_UNSPECIFIED', 'INSPECT_JOB', 'RISK_ANALYSIS_JOB'])
        .exactOptional(),
    }),
  )
  .output(GooglePrivacyDlpV2ListDlpJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ParentDlpJobs = os
  .route({
    method: 'POST',
    path: '/v2/{parent}/dlpJobs',
    tags: ['projects'],
    description:
      'Creates a new job to inspect storage or calculate risk metrics. See https://cloud.google.com/dlp/docs/inspecting-storage and https://cloud.google.com/dlp/docs/compute-risk-analysis to learn more. When no InfoTypes or CustomInfoTypes are specified in inspect jobs, the system will automatically choose what detectors to run. By default this may be all types, but may change over time as detectors are updated.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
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
      inspectJob: GooglePrivacyDlpV2InspectJobConfigSchema.exactOptional(),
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
      riskJob: GooglePrivacyDlpV2RiskAnalysisJobConfigSchema.exactOptional(),
    }),
  )
  .output(GooglePrivacyDlpV2DlpJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ParentImageRedact = os
  .route({
    method: 'POST',
    path: '/v2/{parent}/image:redact',
    tags: ['projects'],
    description:
      'Redacts potentially sensitive info from an image. This method has limits on input size, processing time, and output size. See https://cloud.google.com/dlp/docs/redacting-sensitive-data-images to learn more. When no InfoTypes or CustomInfoTypes are specified in this request, the system will automatically choose what detectors to run. By default this may be all types, but may change over time as detectors are updated.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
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
      byteItem: GooglePrivacyDlpV2ByteContentItemSchema.exactOptional(),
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
      inspectConfig: GooglePrivacyDlpV2InspectConfigSchema.exactOptional(),
      locationId: z
        .string()
        .meta({ description: 'Deprecated. This field has no effect.' })
        .exactOptional(),
    }),
  )
  .output(GooglePrivacyDlpV2RedactImageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ParentInfoTypes = os
  .route({
    method: 'GET',
    path: '/v2/{parent}/infoTypes',
    tags: ['locations'],
    description:
      'Returns a list of the sensitive information types that DLP API supports. See https://cloud.google.com/dlp/docs/infotypes-reference to learn more.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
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
      filter: z.string().exactOptional(),
      languageCode: z.string().exactOptional(),
      locationId: z.string().exactOptional(),
    }),
  )
  .output(GooglePrivacyDlpV2ListInfoTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ParentInspectTemplates = os
  .route({
    method: 'GET',
    path: '/v2/{parent}/inspectTemplates',
    tags: ['projects'],
    description:
      'Lists InspectTemplates. See https://cloud.google.com/dlp/docs/creating-templates to learn more.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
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
      locationId: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(GooglePrivacyDlpV2ListInspectTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ParentInspectTemplates = os
  .route({
    method: 'POST',
    path: '/v2/{parent}/inspectTemplates',
    tags: ['projects'],
    description:
      'Creates an InspectTemplate for reusing frequently used configuration for inspecting content, images, and storage. See https://cloud.google.com/dlp/docs/creating-templates to learn more.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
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
      inspectTemplate: GooglePrivacyDlpV2InspectTemplateSchema.exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ParentJobTriggers = os
  .route({
    method: 'GET',
    path: '/v2/{parent}/jobTriggers',
    tags: ['projects'],
    description:
      'Lists job triggers. See https://cloud.google.com/dlp/docs/creating-job-triggers to learn more.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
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
      filter: z.string().exactOptional(),
      locationId: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      type: z
        .enum(['DLP_JOB_TYPE_UNSPECIFIED', 'INSPECT_JOB', 'RISK_ANALYSIS_JOB'])
        .exactOptional(),
    }),
  )
  .output(GooglePrivacyDlpV2ListJobTriggersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ParentJobTriggers = os
  .route({
    method: 'POST',
    path: '/v2/{parent}/jobTriggers',
    tags: ['projects'],
    description:
      'Creates a job trigger to run DLP actions such as scanning storage for sensitive information on a set schedule. See https://cloud.google.com/dlp/docs/creating-job-triggers to learn more.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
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
      jobTrigger: GooglePrivacyDlpV2JobTriggerSchema.exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ParentStoredInfoTypes = os
  .route({
    method: 'GET',
    path: '/v2/{parent}/storedInfoTypes',
    tags: ['projects'],
    description:
      'Lists stored infoTypes. See https://cloud.google.com/dlp/docs/creating-stored-infotypes to learn more.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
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
      locationId: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(GooglePrivacyDlpV2ListStoredInfoTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ParentStoredInfoTypes = os
  .route({
    method: 'POST',
    path: '/v2/{parent}/storedInfoTypes',
    tags: ['projects'],
    description:
      'Creates a pre-built stored infoType to be used for inspection. See https://cloud.google.com/dlp/docs/creating-stored-infotypes to learn more.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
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
      config: GooglePrivacyDlpV2StoredInfoTypeConfigSchema.exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
