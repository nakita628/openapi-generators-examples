import { oc } from '@orpc/contract'
import * as z from 'zod'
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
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
        updateMask: z.string().exactOptional(),
        classification: CaseClassificationSchema.exactOptional(),
        contactEmail: z
          .string()
          .meta({
            description:
              "A user-supplied email address to send case update notifications for. This should only be used in BYOID flows, where we cannot infer the user's email address directly from their EUCs.",
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time this case was created.', readOnly: true })
          .exactOptional(),
        creator: ActorSchema.exactOptional(),
        description: z
          .string()
          .meta({ description: 'A broad description of the issue.' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'The short summary of the issue reported in this case.' })
          .exactOptional(),
        escalated: z
          .boolean()
          .meta({ description: 'Whether the case is currently escalated.' })
          .exactOptional(),
        languageCode: z
          .string()
          .meta({
            description:
              'The language the user has requested to receive support in. This should be a BCP 47 language code (e.g., `"en"`, `"zh-CN"`, `"zh-TW"`, `"ja"`, `"ko"`). If no language or an unsupported language is specified, this field defaults to English (en). Language selection during case creation may affect your available support options. For a list of supported languages and their support working hours, see: https://cloud.google.com/support/docs/language-working-hours',
          })
          .exactOptional(),
        priority: z
          .enum(['PRIORITY_UNSPECIFIED', 'P0', 'P1', 'P2', 'P3', 'P4'])
          .meta({ description: 'The priority of this case. If this is set, do not set severity.' })
          .exactOptional(),
        severity: z
          .enum(['SEVERITY_UNSPECIFIED', 'S0', 'S1', 'S2', 'S3', 'S4'])
          .meta({ description: 'REMOVED. The severity of this case. Use priority instead.' })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'NEW',
            'IN_PROGRESS_GOOGLE_SUPPORT',
            'ACTION_REQUIRED',
            'SOLUTION_PROVIDED',
            'CLOSED',
          ])
          .meta({
            description: 'Output only. The current status of the support case.',
            readOnly: true,
          })
          .exactOptional(),
        subscriberEmailAddresses: z
          .array(z.string())
          .meta({ description: 'The email addresses to receive updates on this case.' })
          .exactOptional(),
        testCase: z
          .boolean()
          .meta({
            description:
              'Whether this case was created for internal API testing and should not be acted on by the support team.',
          })
          .exactOptional(),
        timeZone: z
          .string()
          .meta({
            description:
              'The timezone of the user who created the support case. It should be in a format IANA recognizes: https://www.iana.org/time-zones. There is no additional validation done by the API.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time this case was last updated.',
            readOnly: true,
          })
          .exactOptional(),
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
        escalation: EscalationSchema.exactOptional(),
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
        classification: CaseClassificationSchema.exactOptional(),
        contactEmail: z
          .string()
          .meta({
            description:
              "A user-supplied email address to send case update notifications for. This should only be used in BYOID flows, where we cannot infer the user's email address directly from their EUCs.",
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time this case was created.', readOnly: true })
          .exactOptional(),
        creator: ActorSchema.exactOptional(),
        description: z
          .string()
          .meta({ description: 'A broad description of the issue.' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'The short summary of the issue reported in this case.' })
          .exactOptional(),
        escalated: z
          .boolean()
          .meta({ description: 'Whether the case is currently escalated.' })
          .exactOptional(),
        languageCode: z
          .string()
          .meta({
            description:
              'The language the user has requested to receive support in. This should be a BCP 47 language code (e.g., `"en"`, `"zh-CN"`, `"zh-TW"`, `"ja"`, `"ko"`). If no language or an unsupported language is specified, this field defaults to English (en). Language selection during case creation may affect your available support options. For a list of supported languages and their support working hours, see: https://cloud.google.com/support/docs/language-working-hours',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The resource name for the case.' }).exactOptional(),
        priority: z
          .enum(['PRIORITY_UNSPECIFIED', 'P0', 'P1', 'P2', 'P3', 'P4'])
          .meta({ description: 'The priority of this case. If this is set, do not set severity.' })
          .exactOptional(),
        severity: z
          .enum(['SEVERITY_UNSPECIFIED', 'S0', 'S1', 'S2', 'S3', 'S4'])
          .meta({ description: 'REMOVED. The severity of this case. Use priority instead.' })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'NEW',
            'IN_PROGRESS_GOOGLE_SUPPORT',
            'ACTION_REQUIRED',
            'SOLUTION_PROVIDED',
            'CLOSED',
          ])
          .meta({
            description: 'Output only. The current status of the support case.',
            readOnly: true,
          })
          .exactOptional(),
        subscriberEmailAddresses: z
          .array(z.string())
          .meta({ description: 'The email addresses to receive updates on this case.' })
          .exactOptional(),
        testCase: z
          .boolean()
          .meta({
            description:
              'Whether this case was created for internal API testing and should not be acted on by the support team.',
          })
          .exactOptional(),
        timeZone: z
          .string()
          .meta({
            description:
              'The timezone of the user who created the support case. It should be in a format IANA recognizes: https://www.iana.org/time-zones. There is no additional validation done by the API.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time this case was last updated.',
            readOnly: true,
          })
          .exactOptional(),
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
        body: z
          .string()
          .meta({
            description:
              'The full comment body. Maximum of 12800 characters. This can contain rich text syntax.',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time when this comment was created.',
            readOnly: true,
          })
          .exactOptional(),
        creator: ActorSchema.exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. The resource name for the comment.', readOnly: true })
          .exactOptional(),
        plainTextBody: z
          .string()
          .meta({
            description:
              'Output only. DEPRECATED. An automatically generated plain text version of body with all rich text syntax stripped.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(CommentSchema),
}
