import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'languageCode?': type('string'),
      'locationId?': type('string'),
      'parent?': type('string'),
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
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'config?': GooglePrivacyDlpV2StoredInfoTypeConfigSchema,
      'updateMask?': type('string').describe('Mask to control which fields get updated.'),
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
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'hybridItem?': GooglePrivacyDlpV2HybridContentItemSchema,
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'deidentifyConfig?': GooglePrivacyDlpV2DeidentifyConfigSchema,
      'deidentifyTemplateName?': type('string').describe(
        'Template to use. Any configuration directly specified in deidentify_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
      ),
      'inspectConfig?': GooglePrivacyDlpV2InspectConfigSchema,
      'inspectTemplateName?': type('string').describe(
        'Template to use. Any configuration directly specified in inspect_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
      ),
      'item?': GooglePrivacyDlpV2ContentItemSchema,
      'locationId?': type('string').describe('Deprecated. This field has no effect.'),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'inspectConfig?': GooglePrivacyDlpV2InspectConfigSchema,
      'inspectTemplateName?': type('string').describe(
        'Template to use. Any configuration directly specified in inspect_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
      ),
      'item?': GooglePrivacyDlpV2ContentItemSchema,
      'locationId?': type('string').describe('Deprecated. This field has no effect.'),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'inspectConfig?': GooglePrivacyDlpV2InspectConfigSchema,
      'inspectTemplateName?': type('string').describe(
        'Template to use. Any configuration directly specified in `inspect_config` will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
      ),
      'item?': GooglePrivacyDlpV2ContentItemSchema,
      'locationId?': type('string').describe('Deprecated. This field has no effect.'),
      'reidentifyConfig?': GooglePrivacyDlpV2DeidentifyConfigSchema,
      'reidentifyTemplateName?': type('string').describe(
        'Template to use. References an instance of `DeidentifyTemplate`. Any configuration directly specified in `reidentify_config` or `inspect_config` will override those set in the template. The `DeidentifyTemplate` used must include only reversible transformations. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
      ),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'locationId?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'deidentifyTemplate?': GooglePrivacyDlpV2DeidentifyTemplateSchema,
      'locationId?': type('string').describe('Deprecated. This field has no effect.'),
      'templateId?': type('string').describe(
        'The template id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
      ),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'locationId?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'type?': type("'DLP_JOB_TYPE_UNSPECIFIED' | 'INSPECT_JOB' | 'RISK_ANALYSIS_JOB'"),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'inspectJob?': GooglePrivacyDlpV2InspectJobConfigSchema,
      'jobId?': type('string').describe(
        'The job id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
      ),
      'locationId?': type('string').describe('Deprecated. This field has no effect.'),
      'riskJob?': GooglePrivacyDlpV2RiskAnalysisJobConfigSchema,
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'byteItem?': GooglePrivacyDlpV2ByteContentItemSchema,
      'imageRedactionConfigs?': type(GooglePrivacyDlpV2ImageRedactionConfigSchema)
        .array()
        .describe('The configuration for specifying what content to redact from images.'),
      'includeFindings?': type('boolean').describe(
        'Whether the response should include findings along with the redacted image.',
      ),
      'inspectConfig?': GooglePrivacyDlpV2InspectConfigSchema,
      'locationId?': type('string').describe('Deprecated. This field has no effect.'),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'languageCode?': type('string'),
      'locationId?': type('string'),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'locationId?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'inspectTemplate?': GooglePrivacyDlpV2InspectTemplateSchema,
      'locationId?': type('string').describe('Deprecated. This field has no effect.'),
      'templateId?': type('string').describe(
        'The template id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
      ),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'locationId?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'type?': type("'DLP_JOB_TYPE_UNSPECIFIED' | 'INSPECT_JOB' | 'RISK_ANALYSIS_JOB'"),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'jobTrigger?': GooglePrivacyDlpV2JobTriggerSchema,
      'locationId?': type('string').describe('Deprecated. This field has no effect.'),
      'triggerId?': type('string').describe(
        'The trigger id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
      ),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'locationId?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'config?': GooglePrivacyDlpV2StoredInfoTypeConfigSchema,
      'locationId?': type('string').describe('Deprecated. This field has no effect.'),
      'storedInfoTypeId?': type('string').describe(
        'The storedInfoType ID can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
      ),
    }),
  )
  .output(GooglePrivacyDlpV2StoredInfoTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
