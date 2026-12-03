import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v2betaRouter = t.router({
  getV2betaCaseClassificationsSearch: t.procedure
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
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(SearchCaseClassificationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaCasesSearch: t.procedure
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
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(SearchCasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaName: t.procedure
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
    .output(CaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2betaName: t.procedure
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
        updateMask: z.string().exactOptional(),
        classification: CaseClassificationSchema.meta({
          description: 'The issue classification applicable to this case.',
        }).exactOptional(),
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
        creator: ActorSchema.meta({
          description:
            'The user who created the case. Note: The name and email will be obfuscated if the case was created by Google Support.',
        }).exactOptional(),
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
    .output(CaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaNameClose: t.procedure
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
    .output(CaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaNameDownload: t.procedure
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
    .output(MediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaNameEscalate: t.procedure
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
        escalation: EscalationSchema.meta({
          description: 'The escalation object to be sent with the escalation request.',
        }).exactOptional(),
      }),
    )
    .output(CaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaParentAttachments: t.procedure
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
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaParentAttachments: t.procedure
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
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaParentCases: t.procedure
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
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListCasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaParentCases: t.procedure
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
        classification: CaseClassificationSchema.meta({
          description: 'The issue classification applicable to this case.',
        }).exactOptional(),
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
        creator: ActorSchema.meta({
          description:
            'The user who created the case. Note: The name and email will be obfuscated if the case was created by Google Support.',
        }).exactOptional(),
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
    .output(CaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaParentComments: t.procedure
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
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListCommentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaParentComments: t.procedure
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
        creator: ActorSchema.meta({
          description: 'Output only. The user or Google Support agent created this comment.',
          readOnly: true,
        }).exactOptional(),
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
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
