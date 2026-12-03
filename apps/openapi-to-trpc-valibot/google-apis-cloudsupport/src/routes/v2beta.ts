import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v2betaRouter = t.router({
  getV2betaCaseClassificationsSearch: t.procedure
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
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          query: v.string(),
        }),
      ),
    )
    .output(SearchCaseClassificationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaCasesSearch: t.procedure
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
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          query: v.string(),
        }),
      ),
    )
    .output(SearchCasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaName: t.procedure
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
    .output(CaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2betaName: t.procedure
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
        updateMask: v.optional(v.string()),
        classification: v.optional(
          v.pipe(
            CaseClassificationSchema,
            v.description('The issue classification applicable to this case.'),
          ),
        ),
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
        creator: v.optional(
          v.pipe(
            ActorSchema,
            v.description(
              'The user who created the case. Note: The name and email will be obfuscated if the case was created by Google Support.',
            ),
          ),
        ),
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
    .output(CaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaNameClose: t.procedure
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
    .output(CaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaNameDownload: t.procedure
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
    .output(MediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaNameEscalate: t.procedure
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
        escalation: v.optional(
          v.pipe(
            EscalationSchema,
            v.description('The escalation object to be sent with the escalation request.'),
          ),
        ),
      }),
    )
    .output(CaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaParentAttachments: t.procedure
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
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaParentAttachments: t.procedure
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
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaParentCases: t.procedure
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
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListCasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaParentCases: t.procedure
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
        classification: v.optional(
          v.pipe(
            CaseClassificationSchema,
            v.description('The issue classification applicable to this case.'),
          ),
        ),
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
        creator: v.optional(
          v.pipe(
            ActorSchema,
            v.description(
              'The user who created the case. Note: The name and email will be obfuscated if the case was created by Google Support.',
            ),
          ),
        ),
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
    .output(CaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaParentComments: t.procedure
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
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListCommentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaParentComments: t.procedure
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
        creator: v.optional(
          v.pipe(
            ActorSchema,
            v.description('Output only. The user or Google Support agent created this comment.'),
            v.metadata({ readOnly: true }),
          ),
        ),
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
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
