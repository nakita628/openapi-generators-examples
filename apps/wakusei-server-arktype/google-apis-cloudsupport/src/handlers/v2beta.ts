import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ActorSchema,
  AttachmentSchema,
  CaseClassificationSchema,
  CaseSchema,
  CommentSchema,
  EscalationSchema,
  ListAttachmentsResponseSchema,
  ListCasesResponseSchema,
  ListCommentsResponseSchema,
  MediaSchema,
  SearchCaseClassificationsResponseSchema,
  SearchCasesResponseSchema,
} from '../components'

export const getV2betaCaseClassificationsSearch = os
  .route({
    method: 'GET',
    path: '/v2beta/caseClassifications:search',
    tags: ['caseClassifications'],
    description:
      'Retrieve valid classifications to be used when creating a support case. The classications are hierarchical, with each classification containing all levels of the hierarchy, separated by " > ". For example "Technical Issue > Compute > Compute Engine".',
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'query?': type('string'),
    }),
  )
  .output(SearchCaseClassificationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2betaCasesSearch = os
  .route({
    method: 'GET',
    path: '/v2beta/cases:search',
    tags: ['cases'],
    description: 'Search cases using the specified query.',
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'query?': type('string'),
    }),
  )
  .output(SearchCasesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2betaName = os
  .route({
    method: 'GET',
    path: '/v2beta/{name}',
    tags: ['cases'],
    description: 'Retrieve the specified case.',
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
  .output(CaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2betaName = os
  .route({
    method: 'PATCH',
    path: '/v2beta/{name}',
    tags: ['cases'],
    description: 'Update the specified case. Only a subset of fields can be updated.',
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
      'updateMask?': type('string'),
      'classification?': CaseClassificationSchema,
      'contactEmail?': type('string').describe(
        "A user-supplied email address to send case update notifications for. This should only be used in BYOID flows, where we cannot infer the user's email address directly from their EUCs.",
      ),
      'createTime?': type('string').describe('Output only. The time this case was created.'),
      'creator?': ActorSchema,
      'description?': type('string').describe('A broad description of the issue.'),
      'displayName?': type('string').describe(
        'The short summary of the issue reported in this case.',
      ),
      'escalated?': type('boolean').describe('Whether the case is currently escalated.'),
      'languageCode?': type('string').describe(
        'The language the user has requested to receive support in. This should be a BCP 47 language code (e.g., `"en"`, `"zh-CN"`, `"zh-TW"`, `"ja"`, `"ko"`). If no language or an unsupported language is specified, this field defaults to English (en). Language selection during case creation may affect your available support options. For a list of supported languages and their support working hours, see: https://cloud.google.com/support/docs/language-working-hours',
      ),
      'priority?': type("'PRIORITY_UNSPECIFIED' | 'P0' | 'P1' | 'P2' | 'P3' | 'P4'").describe(
        'The priority of this case. If this is set, do not set severity.',
      ),
      'severity?': type("'SEVERITY_UNSPECIFIED' | 'S0' | 'S1' | 'S2' | 'S3' | 'S4'").describe(
        'REMOVED. The severity of this case. Use priority instead.',
      ),
      'state?': type(
        "'STATE_UNSPECIFIED' | 'NEW' | 'IN_PROGRESS_GOOGLE_SUPPORT' | 'ACTION_REQUIRED' | 'SOLUTION_PROVIDED' | 'CLOSED'",
      ).describe('Output only. The current status of the support case.'),
      'subscriberEmailAddresses?': type('string[]').describe(
        'The email addresses to receive updates on this case.',
      ),
      'testCase?': type('boolean').describe(
        'Whether this case was created for internal API testing and should not be acted on by the support team.',
      ),
      'timeZone?': type('string').describe(
        'The timezone of the user who created the support case. It should be in a format IANA recognizes: https://www.iana.org/time-zones. There is no additional validation done by the API.',
      ),
      'updateTime?': type('string').describe('Output only. The time this case was last updated.'),
    }),
  )
  .output(CaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2betaNameClose = os
  .route({
    method: 'POST',
    path: '/v2beta/{name}:close',
    tags: ['cases'],
    description: 'Close the specified case.',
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
  .output(CaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2betaNameDownload = os
  .route({
    method: 'GET',
    path: '/v2beta/{name}:download',
    tags: ['media'],
    description:
      'Download a file attachment on a case. Note: HTTP requests must append "?alt=media" to the URL.',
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
  .output(MediaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2betaNameEscalate = os
  .route({
    method: 'POST',
    path: '/v2beta/{name}:escalate',
    tags: ['cases'],
    description:
      "Escalate a case. Escalating a case will initiate the Cloud Support escalation management process. This operation is only available to certain Customer Care tiers. Go to https://cloud.google.com/support and look for 'Technical support escalations' in the feature list to find out which tiers are able to perform escalations.",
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
      'escalation?': EscalationSchema,
    }),
  )
  .output(CaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2betaParentAttachments = os
  .route({
    method: 'GET',
    path: '/v2beta/{parent}/attachments',
    tags: ['cases'],
    description: 'Retrieve all attachments associated with a support case.',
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListAttachmentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2betaParentAttachments = os
  .route({
    method: 'POST',
    path: '/v2beta/{parent}/attachments',
    tags: ['media'],
    description:
      'Create a file attachment on a case or Cloud resource. The attachment object must have the following fields set: filename.',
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
    }),
  )
  .output(AttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2betaParentCases = os
  .route({
    method: 'GET',
    path: '/v2beta/{parent}/cases',
    tags: ['cases'],
    description:
      'Retrieve all cases under the specified parent. Note: Listing cases under an Organization returns only the cases directly parented by that organization. To retrieve all cases under an organization, including cases parented by projects under that organization, use `cases.search`.',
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListCasesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2betaParentCases = os
  .route({
    method: 'POST',
    path: '/v2beta/{parent}/cases',
    tags: ['cases'],
    description:
      'Create a new case and associate it with the given Cloud resource. The case object must have the following fields set: display_name, description, classification, and severity.',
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
      'classification?': CaseClassificationSchema,
      'contactEmail?': type('string').describe(
        "A user-supplied email address to send case update notifications for. This should only be used in BYOID flows, where we cannot infer the user's email address directly from their EUCs.",
      ),
      'createTime?': type('string').describe('Output only. The time this case was created.'),
      'creator?': ActorSchema,
      'description?': type('string').describe('A broad description of the issue.'),
      'displayName?': type('string').describe(
        'The short summary of the issue reported in this case.',
      ),
      'escalated?': type('boolean').describe('Whether the case is currently escalated.'),
      'languageCode?': type('string').describe(
        'The language the user has requested to receive support in. This should be a BCP 47 language code (e.g., `"en"`, `"zh-CN"`, `"zh-TW"`, `"ja"`, `"ko"`). If no language or an unsupported language is specified, this field defaults to English (en). Language selection during case creation may affect your available support options. For a list of supported languages and their support working hours, see: https://cloud.google.com/support/docs/language-working-hours',
      ),
      'name?': type('string').describe('The resource name for the case.'),
      'priority?': type("'PRIORITY_UNSPECIFIED' | 'P0' | 'P1' | 'P2' | 'P3' | 'P4'").describe(
        'The priority of this case. If this is set, do not set severity.',
      ),
      'severity?': type("'SEVERITY_UNSPECIFIED' | 'S0' | 'S1' | 'S2' | 'S3' | 'S4'").describe(
        'REMOVED. The severity of this case. Use priority instead.',
      ),
      'state?': type(
        "'STATE_UNSPECIFIED' | 'NEW' | 'IN_PROGRESS_GOOGLE_SUPPORT' | 'ACTION_REQUIRED' | 'SOLUTION_PROVIDED' | 'CLOSED'",
      ).describe('Output only. The current status of the support case.'),
      'subscriberEmailAddresses?': type('string[]').describe(
        'The email addresses to receive updates on this case.',
      ),
      'testCase?': type('boolean').describe(
        'Whether this case was created for internal API testing and should not be acted on by the support team.',
      ),
      'timeZone?': type('string').describe(
        'The timezone of the user who created the support case. It should be in a format IANA recognizes: https://www.iana.org/time-zones. There is no additional validation done by the API.',
      ),
      'updateTime?': type('string').describe('Output only. The time this case was last updated.'),
    }),
  )
  .output(CaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2betaParentComments = os
  .route({
    method: 'GET',
    path: '/v2beta/{parent}/comments',
    tags: ['cases'],
    description: 'Retrieve all Comments associated with the Case object.',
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListCommentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2betaParentComments = os
  .route({
    method: 'POST',
    path: '/v2beta/{parent}/comments',
    tags: ['cases'],
    description:
      'Add a new comment to the specified Case. The comment object must have the following fields set: body.',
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
      'body?': type('string').describe(
        'The full comment body. Maximum of 12800 characters. This can contain rich text syntax.',
      ),
      'createTime?': type('string').describe(
        'Output only. The time when this comment was created.',
      ),
      'creator?': ActorSchema,
      'name?': type('string').describe('Output only. The resource name for the comment.'),
      'plainTextBody?': type('string').describe(
        'Output only. DEPRECATED. An automatically generated plain text version of body with all rich text syntax stripped.',
      ),
    }),
  )
  .output(CommentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
