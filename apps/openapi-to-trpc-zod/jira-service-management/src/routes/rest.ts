import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AdditionalCommentDTOSchema,
  ApprovalDTOSchema,
  AttachmentCreateResultDTOSchema,
  CSATFeedbackFullDTOSchema,
  CommentDTOSchema,
  CustomerRequestCreateMetaDTOSchema,
  CustomerRequestDTOSchema,
  EntityPropertySchema,
  OrganizationCreateDTOSchema,
  OrganizationDTOSchema,
  PagedDTOApprovalDTOSchema,
  PagedDTOArticleDTOSchema,
  PagedDTOAssetsWorkspaceDTOSchema,
  PagedDTOAttachmentDTOSchema,
  PagedDTOCommentDTOSchema,
  PagedDTOCustomerRequestDTOSchema,
  PagedDTOCustomerRequestStatusDTOSchema,
  PagedDTOCustomerTransitionDTOSchema,
  PagedDTOInsightWorkspaceDTOSchema,
  PagedDTOIssueBeanSchema,
  PagedDTOOrganizationDTOSchema,
  PagedDTOQueueDTOSchema,
  PagedDTORequestTypeDTOSchema,
  PagedDTORequestTypeGroupDTOSchema,
  PagedDTOServiceDeskDTOSchema,
  PagedDTOSlaInformationDTOSchema,
  PagedDTOUserDTOSchema,
  PropertyKeysSchema,
  QueueDTOSchema,
  RequestCreateDTOSchema,
  RequestNotificationSubscriptionDTOSchema,
  RequestTypeDTOSchema,
  RequestTypePermissionCheckResponseSchema,
  RequestValidationResultDTOSchema,
  ServiceDeskDTOSchema,
  SlaInformationDTOSchema,
  SoftwareInfoDTOSchema,
  UserDTOSchema,
} from '../components'

const t = initTRPC.create()

export const restRouter = t.router({
  getRestServicedeskapiAssetsWorkspace: t.procedure
    .input(
      z.object({
        start: z.int32().default(0).exactOptional(),
        limit: z.int32().default(50).exactOptional(),
      }),
    )
    .output(PagedDTOAssetsWorkspaceDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiCustomer: t.procedure
    .input(
      z.object({
        strictConflictStatusCode: z.boolean().exactOptional(),
        displayName: z
          .string()
          .meta({ description: "Customer's name for display in the UI." })
          .exactOptional(),
        email: z.string().meta({ description: "Customer's email address." }).exactOptional(),
        fullName: z
          .string()
          .meta({ description: "Deprecated, please use 'displayName'." })
          .exactOptional(),
      }),
    )
    .output(UserDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiCustomerSkipPermissionCheck: t.procedure
    .input(
      z.object({
        strictConflictStatusCode: z.boolean().exactOptional(),
        displayName: z
          .string()
          .meta({ description: "Customer's name for display in the UI." })
          .exactOptional(),
        email: z.string().meta({ description: "Customer's email address." }).exactOptional(),
        fullName: z
          .string()
          .meta({ description: "Deprecated, please use 'displayName'." })
          .exactOptional(),
      }),
    )
    .output(UserDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestServicedeskapiCustomerUserAccountIdRevokePortalOnlyAccess: t.procedure
    .input(z.object({ accountId: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiInfo: t.procedure.output(SoftwareInfoDTOSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestServicedeskapiInsightWorkspace: t.procedure
    .input(
      z.object({
        start: z.int32().default(0).exactOptional(),
        limit: z.int32().default(50).exactOptional(),
      }),
    )
    .output(PagedDTOInsightWorkspaceDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiKnowledgebaseArticle: t.procedure
    .input(
      z.object({
        query: z.string(),
        highlight: z.boolean().default(false),
        start: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        cursor: z.string().exactOptional(),
        prev: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(PagedDTOArticleDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiKnowledgebaseArticleViewPageId: t.procedure
    .input(
      z.object({
        pageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiOrganization: t.procedure
    .input(
      z.object({
        start: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    )
    .output(PagedDTOOrganizationDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiOrganization: t.procedure
    .input(OrganizationCreateDTOSchema)
    .output(OrganizationDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiOrganizationOrganizationId: t.procedure
    .input(z.object({ organizationId: z.int32() }))
    .output(OrganizationDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiOrganizationOrganizationId: t.procedure
    .input(z.object({ organizationId: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiOrganizationOrganizationIdProperty: t.procedure
    .input(z.object({ organizationId: z.string() }))
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKey: t.procedure
    .input(z.object({ organizationId: z.string(), propertyKey: z.string() }))
    .output(EntityPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKey: t.procedure
    .input(z.object({ organizationId: z.string(), propertyKey: z.string(), body: z.any() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKey: t.procedure
    .input(z.object({ organizationId: z.string(), propertyKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiOrganizationOrganizationIdUser: t.procedure
    .input(
      z.object({
        organizationId: z.int32(),
        start: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PagedDTOUserDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiOrganizationOrganizationIdUser: t.procedure
    .input(
      z.object({
        organizationId: z.int32(),
        accountIds: z
          .array(z.string())
          .meta({
            description:
              'List of customers, specific by account IDs, to add to or remove from the organization.',
          })
          .exactOptional(),
        usernames: z
          .array(z.string())
          .meta({
            description:
              'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiOrganizationOrganizationIdUser: t.procedure
    .input(
      z.object({
        organizationId: z.int32(),
        accountIds: z
          .array(z.string())
          .meta({
            description:
              'List of customers, specific by account IDs, to add to or remove from the organization.',
          })
          .exactOptional(),
        usernames: z
          .array(z.string())
          .meta({
            description:
              'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequest: t.procedure
    .input(
      z.object({
        searchTerm: z.string().exactOptional(),
        requestOwnership: z.array(z.string().default('')).exactOptional(),
        requestStatus: z.string().exactOptional(),
        approvalStatus: z.string().exactOptional(),
        organizationId: z.int32().exactOptional(),
        serviceDeskId: z.int32().exactOptional(),
        requestTypeId: z.int32().exactOptional(),
        expand: z.array(z.string().default('')).exactOptional(),
        start: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PagedDTOCustomerRequestDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequest: t.procedure
    .input(RequestCreateDTOSchema)
    .output(CustomerRequestDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequestValidate: t.procedure
    .input(RequestCreateDTOSchema)
    .output(RequestValidationResultDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKey: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        expand: z.array(z.string().default('')).exactOptional(),
      }),
    )
    .output(CustomerRequestDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyApproval: t.procedure
    .input(
      z.object({
        start: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        issueIdOrKey: z.string(),
      }),
    )
    .output(PagedDTOApprovalDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalId: t.procedure
    .input(z.object({ issueIdOrKey: z.string(), approvalId: z.int32() }))
    .output(ApprovalDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalId: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        approvalId: z.int32(),
        decision: z
          .enum(['approve', 'decline'])
          .meta({ description: 'Response to the approval request.' })
          .exactOptional(),
      }),
    )
    .output(ApprovalDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyAttachment: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        start: z.int32().default(0),
        limit: z.int32().default(50),
      }),
    )
    .output(PagedDTOAttachmentDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequestIssueIdOrKeyAttachment: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        additionalComment: AdditionalCommentDTOSchema.meta({
          description: 'Additional content of the comment',
        }).exactOptional(),
        public: z
          .boolean()
          .meta({
            description:
              'Controls whether the comment and its attachments are visible to customers',
          })
          .exactOptional(),
        temporaryAttachmentIds: z
          .array(z.string())
          .meta({
            description:
              'List of IDs for the temporary attachments to be added to the customer request.',
          })
          .exactOptional(),
      }),
    )
    .output(AttachmentCreateResultDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentId: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        attachmentId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnail: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        attachmentId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyComment: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        public: z.boolean().exactOptional(),
        internal: z.boolean().exactOptional(),
        expand: z.array(z.string().default('')).exactOptional(),
        start: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PagedDTOCommentDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequestIssueIdOrKeyComment: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        body: z.string().meta({ description: 'Content of the comment.' }).exactOptional(),
        public: z
          .boolean()
          .meta({
            description:
              'Indicates whether the comment is public (true) or private/internal (false).',
          })
          .exactOptional(),
      }),
    )
    .output(CommentDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyCommentCommentId: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        commentId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        expand: z.array(z.string().default('')).exactOptional(),
      }),
    )
    .output(CommentDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachment: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        commentId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        start: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PagedDTOAttachmentDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyNotification: t.procedure
    .input(z.object({ issueIdOrKey: z.string() }))
    .output(RequestNotificationSubscriptionDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestServicedeskapiRequestIssueIdOrKeyNotification: t.procedure
    .input(z.object({ issueIdOrKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiRequestIssueIdOrKeyNotification: t.procedure
    .input(z.object({ issueIdOrKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyParticipant: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        start: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PagedDTOUserDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequestIssueIdOrKeyParticipant: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        accountIds: z
          .array(z.string())
          .meta({
            description:
              'List of users, specified by account IDs, to add to or remove as participants in the request.',
          })
          .exactOptional(),
        usernames: z
          .array(z.string())
          .meta({
            description:
              'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
          })
          .exactOptional(),
      }),
    )
    .output(PagedDTOUserDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiRequestIssueIdOrKeyParticipant: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        accountIds: z
          .array(z.string())
          .meta({
            description:
              'List of users, specified by account IDs, to add to or remove as participants in the request.',
          })
          .exactOptional(),
        usernames: z
          .array(z.string())
          .meta({
            description:
              'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
          })
          .exactOptional(),
      }),
    )
    .output(PagedDTOUserDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeySla: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        start: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PagedDTOSlaInformationDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricId: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        slaMetricId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(SlaInformationDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyStatus: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        start: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PagedDTOCustomerRequestStatusDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyTransition: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        start: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PagedDTOCustomerTransitionDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequestIssueIdOrKeyTransition: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        additionalComment: AdditionalCommentDTOSchema.meta({
          description: 'Comment explaining the reason for the transition.',
        }).exactOptional(),
        id: z
          .string()
          .meta({ description: 'ID of the transition to be performed.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestRequestIdOrKeyFeedback: t.procedure
    .input(z.object({ requestIdOrKey: z.string() }))
    .output(CSATFeedbackFullDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequestRequestIdOrKeyFeedback: t.procedure
    .input(
      z.object({
        requestIdOrKey: z.string(),
        comment: AdditionalCommentDTOSchema.meta({
          description: '(Optional) The comment provided with this feedback.',
        }).exactOptional(),
        rating: z
          .int32()
          .meta({
            description:
              'A numeric representation of the rating, this must be an integer value between 1 and 5.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'Indicates the type of feedback, supported values: `csat`.' })
          .exactOptional(),
      }),
    )
    .output(CSATFeedbackFullDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiRequestRequestIdOrKeyFeedback: t.procedure
    .input(z.object({ requestIdOrKey: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequesttype: t.procedure
    .input(
      z.object({
        searchQuery: z.string().exactOptional(),
        serviceDeskId: z.array(z.int32()).exactOptional(),
        start: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        expand: z.array(z.string().default('')).exactOptional(),
        includeHiddenRequestTypesInSearch: z.boolean().default(false).exactOptional(),
        restrictionStatus: z.string().exactOptional(),
      }),
    )
    .output(PagedDTORequestTypeDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedesk: t.procedure
    .input(z.object({ start: z.int32().exactOptional(), limit: z.int32().exactOptional() }))
    .output(PagedDTOServiceDeskDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskId: t.procedure
    .input(z.object({ serviceDeskId: z.string() }))
    .output(ServiceDeskDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdAttachTemporaryFile: t.procedure
    .input(z.object({ serviceDeskId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdCustomer: t.procedure
    .input(
      z.object({
        serviceDeskId: z.string(),
        query: z.string().exactOptional(),
        start: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PagedDTOUserDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdCustomer: t.procedure
    .input(
      z.object({
        serviceDeskId: z.string(),
        accountIds: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'List of users, specified by account IDs, to add to or remove from a service desk.',
          })
          .exactOptional(),
        usernames: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiServicedeskServiceDeskIdCustomer: t.procedure
    .input(
      z.object({
        serviceDeskId: z.string(),
        accountIds: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'List of users, specified by account IDs, to add to or remove from a service desk.',
          })
          .exactOptional(),
        usernames: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdCustomerInvite: t.procedure
    .input(
      z.object({
        serviceDeskId: z.string(),
        strictConflictStatusCode: z.boolean().exactOptional(),
        displayName: z
          .string()
          .meta({ description: "Customer's name for display in the UI." })
          .exactOptional(),
        email: z.string().meta({ description: "Customer's email address." }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdCustomerSkipPermissionCheck: t.procedure
    .input(
      z.object({
        serviceDeskId: z.string(),
        accountIds: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'List of users, specified by account IDs, to add to or remove from a service desk.',
          })
          .exactOptional(),
        usernames: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticle: t.procedure
    .input(
      z.object({
        serviceDeskId: z.string(),
        query: z.string(),
        highlight: z.boolean().default(false).exactOptional(),
        start: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        cursor: z.string().exactOptional(),
        prev: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(PagedDTOArticleDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdOrganization: t.procedure
    .input(
      z.object({
        serviceDeskId: z.string(),
        start: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    )
    .output(PagedDTOOrganizationDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdOrganization: t.procedure
    .input(
      z.object({
        serviceDeskId: z.string(),
        organizationId: z
          .int32()
          .meta({
            description:
              "List of organizations, specified by 'ID' field values, to add to or remove from the service desk.",
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiServicedeskServiceDeskIdOrganization: t.procedure
    .input(
      z.object({
        serviceDeskId: z.string(),
        organizationId: z
          .int32()
          .meta({
            description:
              "List of organizations, specified by 'ID' field values, to add to or remove from the service desk.",
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdQueue: t.procedure
    .input(
      z.object({
        serviceDeskId: z.string(),
        includeCount: z.boolean().default(false).exactOptional(),
        start: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PagedDTOQueueDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdQueueQueueId: t.procedure
    .input(
      z.object({
        serviceDeskId: z.string(),
        queueId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        includeCount: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(QueueDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssue: t.procedure
    .input(
      z.object({
        serviceDeskId: z.string(),
        queueId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        start: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PagedDTOIssueBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdRequesttype: t.procedure
    .input(
      z.object({
        serviceDeskId: z.string(),
        groupId: z.int32().exactOptional(),
        expand: z.array(z.string().default('')).exactOptional(),
        searchQuery: z.string().exactOptional(),
        start: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        includeHiddenRequestTypesInSearch: z.boolean().default(false).exactOptional(),
        restrictionStatus: z.string().exactOptional(),
      }),
    )
    .output(PagedDTORequestTypeDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdRequesttype: t.procedure
    .input(
      z.object({
        serviceDeskId: z.string(),
        description: z
          .string()
          .meta({ description: 'Description of the request type on the service desk.' })
          .exactOptional(),
        helpText: z
          .string()
          .meta({ description: 'Help text for the request type on the service desk.' })
          .exactOptional(),
        issueTypeId: z
          .string()
          .meta({ description: 'ID of the request type to add to the service desk.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of the request type on the service desk.' })
          .exactOptional(),
      }),
    )
    .output(RequestTypeDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdRequesttypePermissionsCheck: t.procedure
    .input(
      z.object({
        serviceDeskId: z.string(),
        accountId: z.string().meta({ description: 'The account ID of a user.' }).exactOptional(),
        permissions: z
          .array(z.enum(['canCreateRequest', 'canAdminister']))
          .meta({ description: 'List of requested permissions.' })
          .exactOptional(),
        requestTypeIds: z
          .array(z.int32())
          .meta({ description: 'List of request type IDs.' })
          .exactOptional(),
      }),
    )
    .output(RequestTypePermissionCheckResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeId: t.procedure
    .input(
      z.object({
        serviceDeskId: z.string(),
        requestTypeId: z.string(),
        expand: z.array(z.string().default('')).exactOptional(),
      }),
    )
    .output(RequestTypeDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeId: t.procedure
    .input(z.object({ serviceDeskId: z.string(), requestTypeId: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdField: t.procedure
    .input(
      z.object({
        serviceDeskId: z.string(),
        requestTypeId: z.int32(),
        expand: z.array(z.string().default('')).exactOptional(),
      }),
    )
    .output(CustomerRequestCreateMetaDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdProperty: t.procedure
    .input(z.object({ requestTypeId: z.int32(), serviceDeskId: z.string() }))
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKey:
    t.procedure
      .input(
        z.object({ serviceDeskId: z.string(), requestTypeId: z.int32(), propertyKey: z.string() }),
      )
      .output(EntityPropertySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKey:
    t.procedure
      .input(
        z.object({ serviceDeskId: z.string(), requestTypeId: z.int32(), propertyKey: z.string() }),
      )
      .output(z.any())
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKey:
    t.procedure
      .input(
        z.object({ serviceDeskId: z.string(), requestTypeId: z.int32(), propertyKey: z.string() }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRestServicedeskapiServicedeskServiceDeskIdRequesttypegroup: t.procedure
    .input(
      z.object({
        serviceDeskId: z.string(),
        start: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PagedDTORequestTypeGroupDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
