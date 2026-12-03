import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
} from './components'

export const contract = {
  getV2betaCaseClassificationsSearch: oc
    .route({
      method: 'GET',
      path: '/v2beta/caseClassifications:search',
      tags: ['caseClassifications'],
      description:
        'Retrieve valid classifications to be used when creating a support case. The classications are hierarchical, with each classification containing all levels of the hierarchy, separated by " > ". For example "Technical Issue > Compute > Compute Engine".',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        query: v.optional(v.string()),
      }),
    )
    .output(SearchCaseClassificationsResponseSchema),
  getV2betaCasesSearch: oc
    .route({
      method: 'GET',
      path: '/v2beta/cases:search',
      tags: ['cases'],
      description: 'Search cases using the specified query.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        query: v.optional(v.string()),
      }),
    )
    .output(SearchCasesResponseSchema),
  getV2betaName: oc
    .route({
      method: 'GET',
      path: '/v2beta/{name}',
      tags: ['cases'],
      description: 'Retrieve the specified case.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(CaseSchema),
  patchV2betaName: oc
    .route({
      method: 'PATCH',
      path: '/v2beta/{name}',
      tags: ['cases'],
      description: 'Update the specified case. Only a subset of fields can be updated.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        classification: v.optional(CaseClassificationSchema),
        contactEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A user-supplied email address to send case update notifications for. This should only be used in BYOID flows, where we cannot infer the user's email address directly from their EUCs.",
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time this case was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        creator: v.optional(ActorSchema),
        description: v.optional(
          v.pipe(v.string(), v.description('A broad description of the issue.')),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('The short summary of the issue reported in this case.'),
          ),
        ),
        escalated: v.optional(
          v.pipe(v.boolean(), v.description('Whether the case is currently escalated.')),
        ),
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The language the user has requested to receive support in. This should be a BCP 47 language code (e.g., `"en"`, `"zh-CN"`, `"zh-TW"`, `"ja"`, `"ko"`). If no language or an unsupported language is specified, this field defaults to English (en). Language selection during case creation may affect your available support options. For a list of supported languages and their support working hours, see: https://cloud.google.com/support/docs/language-working-hours',
            ),
          ),
        ),
        priority: v.optional(
          v.pipe(
            v.picklist(['PRIORITY_UNSPECIFIED', 'P0', 'P1', 'P2', 'P3', 'P4']),
            v.description('The priority of this case. If this is set, do not set severity.'),
          ),
        ),
        severity: v.optional(
          v.pipe(
            v.picklist(['SEVERITY_UNSPECIFIED', 'S0', 'S1', 'S2', 'S3', 'S4']),
            v.description('REMOVED. The severity of this case. Use priority instead.'),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'NEW',
              'IN_PROGRESS_GOOGLE_SUPPORT',
              'ACTION_REQUIRED',
              'SOLUTION_PROVIDED',
              'CLOSED',
            ]),
            v.description('Output only. The current status of the support case.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        subscriberEmailAddresses: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The email addresses to receive updates on this case.'),
          ),
        ),
        testCase: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this case was created for internal API testing and should not be acted on by the support team.',
            ),
          ),
        ),
        timeZone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timezone of the user who created the support case. It should be in a format IANA recognizes: https://www.iana.org/time-zones. There is no additional validation done by the API.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time this case was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(CaseSchema),
  postV2betaNameClose: oc
    .route({
      method: 'POST',
      path: '/v2beta/{name}:close',
      tags: ['cases'],
      description: 'Close the specified case.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(CaseSchema),
  getV2betaNameDownload: oc
    .route({
      method: 'GET',
      path: '/v2beta/{name}:download',
      tags: ['media'],
      description:
        'Download a file attachment on a case. Note: HTTP requests must append "?alt=media" to the URL.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(MediaSchema),
  postV2betaNameEscalate: oc
    .route({
      method: 'POST',
      path: '/v2beta/{name}:escalate',
      tags: ['cases'],
      description:
        "Escalate a case. Escalating a case will initiate the Cloud Support escalation management process. This operation is only available to certain Customer Care tiers. Go to https://cloud.google.com/support and look for 'Technical support escalations' in the feature list to find out which tiers are able to perform escalations.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        escalation: v.optional(EscalationSchema),
      }),
    )
    .output(CaseSchema),
  getV2betaParentAttachments: oc
    .route({
      method: 'GET',
      path: '/v2beta/{parent}/attachments',
      tags: ['cases'],
      description: 'Retrieve all attachments associated with a support case.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListAttachmentsResponseSchema),
  postV2betaParentAttachments: oc
    .route({
      method: 'POST',
      path: '/v2beta/{parent}/attachments',
      tags: ['media'],
      description:
        'Create a file attachment on a case or Cloud resource. The attachment object must have the following fields set: filename.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(AttachmentSchema),
  getV2betaParentCases: oc
    .route({
      method: 'GET',
      path: '/v2beta/{parent}/cases',
      tags: ['cases'],
      description:
        'Retrieve all cases under the specified parent. Note: Listing cases under an Organization returns only the cases directly parented by that organization. To retrieve all cases under an organization, including cases parented by projects under that organization, use `cases.search`.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListCasesResponseSchema),
  postV2betaParentCases: oc
    .route({
      method: 'POST',
      path: '/v2beta/{parent}/cases',
      tags: ['cases'],
      description:
        'Create a new case and associate it with the given Cloud resource. The case object must have the following fields set: display_name, description, classification, and severity.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        classification: v.optional(CaseClassificationSchema),
        contactEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A user-supplied email address to send case update notifications for. This should only be used in BYOID flows, where we cannot infer the user's email address directly from their EUCs.",
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time this case was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        creator: v.optional(ActorSchema),
        description: v.optional(
          v.pipe(v.string(), v.description('A broad description of the issue.')),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('The short summary of the issue reported in this case.'),
          ),
        ),
        escalated: v.optional(
          v.pipe(v.boolean(), v.description('Whether the case is currently escalated.')),
        ),
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The language the user has requested to receive support in. This should be a BCP 47 language code (e.g., `"en"`, `"zh-CN"`, `"zh-TW"`, `"ja"`, `"ko"`). If no language or an unsupported language is specified, this field defaults to English (en). Language selection during case creation may affect your available support options. For a list of supported languages and their support working hours, see: https://cloud.google.com/support/docs/language-working-hours',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The resource name for the case.'))),
        priority: v.optional(
          v.pipe(
            v.picklist(['PRIORITY_UNSPECIFIED', 'P0', 'P1', 'P2', 'P3', 'P4']),
            v.description('The priority of this case. If this is set, do not set severity.'),
          ),
        ),
        severity: v.optional(
          v.pipe(
            v.picklist(['SEVERITY_UNSPECIFIED', 'S0', 'S1', 'S2', 'S3', 'S4']),
            v.description('REMOVED. The severity of this case. Use priority instead.'),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'NEW',
              'IN_PROGRESS_GOOGLE_SUPPORT',
              'ACTION_REQUIRED',
              'SOLUTION_PROVIDED',
              'CLOSED',
            ]),
            v.description('Output only. The current status of the support case.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        subscriberEmailAddresses: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The email addresses to receive updates on this case.'),
          ),
        ),
        testCase: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this case was created for internal API testing and should not be acted on by the support team.',
            ),
          ),
        ),
        timeZone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timezone of the user who created the support case. It should be in a format IANA recognizes: https://www.iana.org/time-zones. There is no additional validation done by the API.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time this case was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(CaseSchema),
  getV2betaParentComments: oc
    .route({
      method: 'GET',
      path: '/v2beta/{parent}/comments',
      tags: ['cases'],
      description: 'Retrieve all Comments associated with the Case object.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListCommentsResponseSchema),
  postV2betaParentComments: oc
    .route({
      method: 'POST',
      path: '/v2beta/{parent}/comments',
      tags: ['cases'],
      description:
        'Add a new comment to the specified Case. The comment object must have the following fields set: body.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The full comment body. Maximum of 12800 characters. This can contain rich text syntax.',
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when this comment was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        creator: v.optional(ActorSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name for the comment.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        plainTextBody: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. DEPRECATED. An automatically generated plain text version of body with all rich text syntax stripped.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(CommentSchema),
}
