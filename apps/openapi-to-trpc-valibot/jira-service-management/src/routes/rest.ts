import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(PagedDTOAssetsWorkspaceDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiCustomer: t.procedure
    .input(
      v.partial(
        v.object({
          strictConflictStatusCode: v.boolean(),
          displayName: v.pipe(v.string(), v.description("Customer's name for display in the UI.")),
          email: v.pipe(v.string(), v.description("Customer's email address.")),
          fullName: v.pipe(v.string(), v.description("Deprecated, please use 'displayName'.")),
        }),
      ),
    )
    .output(UserDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiCustomerSkipPermissionCheck: t.procedure
    .input(
      v.partial(
        v.object({
          strictConflictStatusCode: v.boolean(),
          displayName: v.pipe(v.string(), v.description("Customer's name for display in the UI.")),
          email: v.pipe(v.string(), v.description("Customer's email address.")),
          fullName: v.pipe(v.string(), v.description("Deprecated, please use 'displayName'.")),
        }),
      ),
    )
    .output(UserDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestServicedeskapiCustomerUserAccountIdRevokePortalOnlyAccess: t.procedure
    .input(v.object({ accountId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiInfo: t.procedure.output(SoftwareInfoDTOSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestServicedeskapiInsightWorkspace: t.procedure
    .input(
      v.object({
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(PagedDTOInsightWorkspaceDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiKnowledgebaseArticle: t.procedure
    .input(
      v.object({
        query: v.string(),
        highlight: v.optional(v.boolean(), false),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        cursor: v.optional(v.string()),
        prev: v.optional(v.boolean(), false),
      }),
    )
    .output(PagedDTOArticleDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiKnowledgebaseArticleViewPageId: t.procedure
    .input(
      v.object({
        pageId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiOrganization: t.procedure
    .input(
      v.partial(
        v.object({
          start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          accountId: v.string(),
        }),
      ),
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
    .input(
      v.object({
        organizationId: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(OrganizationDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiOrganizationOrganizationId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiOrganizationOrganizationIdProperty: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKey: t.procedure
    .input(v.object({ organizationId: v.string(), propertyKey: v.string() }))
    .output(EntityPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKey: t.procedure
    .input(v.object({ organizationId: v.string(), propertyKey: v.string(), body: v.any() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKey: t.procedure
    .input(v.object({ organizationId: v.string(), propertyKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiOrganizationOrganizationIdUser: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PagedDTOUserDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiOrganizationOrganizationIdUser: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        accountIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of customers, specific by account IDs, to add to or remove from the organization.',
            ),
          ),
        ),
        usernames: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiOrganizationOrganizationIdUser: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        accountIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of customers, specific by account IDs, to add to or remove from the organization.',
            ),
          ),
        ),
        usernames: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequest: t.procedure
    .input(
      v.partial(
        v.object({
          searchTerm: v.string(),
          requestOwnership: v.array(v.optional(v.string(), '')),
          requestStatus: v.string(),
          approvalStatus: v.string(),
          organizationId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          serviceDeskId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          requestTypeId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          expand: v.array(v.optional(v.string(), '')),
          start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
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
      v.object({
        issueIdOrKey: v.string(),
        expand: v.optional(v.array(v.optional(v.string(), ''))),
      }),
    )
    .output(CustomerRequestDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyApproval: t.procedure
    .input(
      v.object({
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        issueIdOrKey: v.string(),
      }),
    )
    .output(PagedDTOApprovalDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalId: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        approvalId: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(ApprovalDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalId: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        approvalId: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        decision: v.optional(
          v.pipe(
            v.picklist(['approve', 'decline']),
            v.description('Response to the approval request.'),
          ),
        ),
      }),
    )
    .output(ApprovalDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyAttachment: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(PagedDTOAttachmentDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequestIssueIdOrKeyAttachment: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        additionalComment: v.optional(
          v.pipe(AdditionalCommentDTOSchema, v.description('Additional content of the comment')),
        ),
        public: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Controls whether the comment and its attachments are visible to customers',
            ),
          ),
        ),
        temporaryAttachmentIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of IDs for the temporary attachments to be added to the customer request.',
            ),
          ),
        ),
      }),
    )
    .output(AttachmentCreateResultDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentId: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        attachmentId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnail: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        attachmentId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyComment: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        public: v.optional(v.boolean()),
        internal: v.optional(v.boolean()),
        expand: v.optional(v.array(v.optional(v.string(), ''))),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PagedDTOCommentDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequestIssueIdOrKeyComment: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        body: v.optional(v.pipe(v.string(), v.description('Content of the comment.'))),
        public: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether the comment is public (true) or private/internal (false).',
            ),
          ),
        ),
      }),
    )
    .output(CommentDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyCommentCommentId: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        commentId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        expand: v.optional(v.array(v.optional(v.string(), ''))),
      }),
    )
    .output(CommentDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachment: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        commentId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PagedDTOAttachmentDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyNotification: t.procedure
    .input(v.object({ issueIdOrKey: v.string() }))
    .output(RequestNotificationSubscriptionDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestServicedeskapiRequestIssueIdOrKeyNotification: t.procedure
    .input(v.object({ issueIdOrKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiRequestIssueIdOrKeyNotification: t.procedure
    .input(v.object({ issueIdOrKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyParticipant: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PagedDTOUserDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequestIssueIdOrKeyParticipant: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        accountIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of users, specified by account IDs, to add to or remove as participants in the request.',
            ),
          ),
        ),
        usernames: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
            ),
          ),
        ),
      }),
    )
    .output(PagedDTOUserDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiRequestIssueIdOrKeyParticipant: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        accountIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of users, specified by account IDs, to add to or remove as participants in the request.',
            ),
          ),
        ),
        usernames: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
            ),
          ),
        ),
      }),
    )
    .output(PagedDTOUserDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeySla: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PagedDTOSlaInformationDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricId: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        slaMetricId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(SlaInformationDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyStatus: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PagedDTOCustomerRequestStatusDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyTransition: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PagedDTOCustomerTransitionDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequestIssueIdOrKeyTransition: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        additionalComment: v.optional(
          v.pipe(
            AdditionalCommentDTOSchema,
            v.description('Comment explaining the reason for the transition.'),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('ID of the transition to be performed.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestRequestIdOrKeyFeedback: t.procedure
    .input(v.object({ requestIdOrKey: v.string() }))
    .output(CSATFeedbackFullDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequestRequestIdOrKeyFeedback: t.procedure
    .input(
      v.object({
        requestIdOrKey: v.string(),
        comment: v.optional(
          v.pipe(
            AdditionalCommentDTOSchema,
            v.description('(Optional) The comment provided with this feedback.'),
          ),
        ),
        rating: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'A numeric representation of the rating, this must be an integer value between 1 and 5.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description('Indicates the type of feedback, supported values: `csat`.'),
          ),
        ),
      }),
    )
    .output(CSATFeedbackFullDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiRequestRequestIdOrKeyFeedback: t.procedure
    .input(v.object({ requestIdOrKey: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequesttype: t.procedure
    .input(
      v.object({
        searchQuery: v.optional(v.string()),
        serviceDeskId: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        expand: v.optional(v.array(v.optional(v.string(), ''))),
        includeHiddenRequestTypesInSearch: v.optional(v.boolean(), false),
        restrictionStatus: v.optional(v.string()),
      }),
    )
    .output(PagedDTORequestTypeDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedesk: t.procedure
    .input(
      v.partial(
        v.object({
          start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(PagedDTOServiceDeskDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskId: t.procedure
    .input(v.object({ serviceDeskId: v.string() }))
    .output(ServiceDeskDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdAttachTemporaryFile: t.procedure
    .input(v.object({ serviceDeskId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdCustomer: t.procedure
    .input(
      v.object({
        serviceDeskId: v.string(),
        query: v.optional(v.string()),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PagedDTOUserDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdCustomer: t.procedure
    .input(
      v.object({
        serviceDeskId: v.string(),
        accountIds: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'List of users, specified by account IDs, to add to or remove from a service desk.',
            ),
          ),
        ),
        usernames: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiServicedeskServiceDeskIdCustomer: t.procedure
    .input(
      v.object({
        serviceDeskId: v.string(),
        accountIds: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'List of users, specified by account IDs, to add to or remove from a service desk.',
            ),
          ),
        ),
        usernames: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdCustomerInvite: t.procedure
    .input(
      v.object({
        serviceDeskId: v.string(),
        strictConflictStatusCode: v.optional(v.boolean()),
        displayName: v.optional(
          v.pipe(v.string(), v.description("Customer's name for display in the UI.")),
        ),
        email: v.optional(v.pipe(v.string(), v.description("Customer's email address."))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdCustomerSkipPermissionCheck: t.procedure
    .input(
      v.object({
        serviceDeskId: v.string(),
        accountIds: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'List of users, specified by account IDs, to add to or remove from a service desk.',
            ),
          ),
        ),
        usernames: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
            ),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticle: t.procedure
    .input(
      v.object({
        serviceDeskId: v.string(),
        query: v.string(),
        highlight: v.optional(v.boolean(), false),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        cursor: v.optional(v.string()),
        prev: v.optional(v.boolean(), false),
      }),
    )
    .output(PagedDTOArticleDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdOrganization: t.procedure
    .input(
      v.object({
        serviceDeskId: v.string(),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        accountId: v.optional(v.string()),
      }),
    )
    .output(PagedDTOOrganizationDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdOrganization: t.procedure
    .input(
      v.object({
        serviceDeskId: v.string(),
        organizationId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "List of organizations, specified by 'ID' field values, to add to or remove from the service desk.",
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiServicedeskServiceDeskIdOrganization: t.procedure
    .input(
      v.object({
        serviceDeskId: v.string(),
        organizationId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "List of organizations, specified by 'ID' field values, to add to or remove from the service desk.",
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdQueue: t.procedure
    .input(
      v.object({
        serviceDeskId: v.string(),
        includeCount: v.optional(v.boolean(), false),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PagedDTOQueueDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdQueueQueueId: t.procedure
    .input(
      v.object({
        serviceDeskId: v.string(),
        queueId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        includeCount: v.optional(v.boolean(), false),
      }),
    )
    .output(QueueDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssue: t.procedure
    .input(
      v.object({
        serviceDeskId: v.string(),
        queueId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PagedDTOIssueBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdRequesttype: t.procedure
    .input(
      v.object({
        serviceDeskId: v.string(),
        groupId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        expand: v.optional(v.array(v.optional(v.string(), ''))),
        searchQuery: v.optional(v.string()),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        includeHiddenRequestTypesInSearch: v.optional(v.boolean(), false),
        restrictionStatus: v.optional(v.string()),
      }),
    )
    .output(PagedDTORequestTypeDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdRequesttype: t.procedure
    .input(
      v.object({
        serviceDeskId: v.string(),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the request type on the service desk.')),
        ),
        helpText: v.optional(
          v.pipe(v.string(), v.description('Help text for the request type on the service desk.')),
        ),
        issueTypeId: v.optional(
          v.pipe(v.string(), v.description('ID of the request type to add to the service desk.')),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Name of the request type on the service desk.')),
        ),
      }),
    )
    .output(RequestTypeDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdRequesttypePermissionsCheck: t.procedure
    .input(
      v.object({
        serviceDeskId: v.string(),
        accountId: v.optional(v.pipe(v.string(), v.description('The account ID of a user.'))),
        permissions: v.optional(
          v.pipe(
            v.array(v.picklist(['canCreateRequest', 'canAdminister'])),
            v.description('List of requested permissions.'),
          ),
        ),
        requestTypeIds: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('List of request type IDs.'),
          ),
        ),
      }),
    )
    .output(RequestTypePermissionCheckResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeId: t.procedure
    .input(
      v.object({
        serviceDeskId: v.string(),
        requestTypeId: v.string(),
        expand: v.optional(v.array(v.optional(v.string(), ''))),
      }),
    )
    .output(RequestTypeDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeId: t.procedure
    .input(
      v.object({
        serviceDeskId: v.string(),
        requestTypeId: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdField: t.procedure
    .input(
      v.object({
        serviceDeskId: v.string(),
        requestTypeId: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        expand: v.optional(v.array(v.optional(v.string(), ''))),
      }),
    )
    .output(CustomerRequestCreateMetaDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdProperty: t.procedure
    .input(
      v.object({
        requestTypeId: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        serviceDeskId: v.string(),
      }),
    )
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKey:
    t.procedure
      .input(
        v.object({
          serviceDeskId: v.string(),
          requestTypeId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          propertyKey: v.string(),
        }),
      )
      .output(EntityPropertySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKey:
    t.procedure
      .input(
        v.object({
          serviceDeskId: v.string(),
          requestTypeId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          propertyKey: v.string(),
        }),
      )
      .output(v.any())
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKey:
    t.procedure
      .input(
        v.object({
          serviceDeskId: v.string(),
          requestTypeId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          propertyKey: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRestServicedeskapiServicedeskServiceDeskIdRequesttypegroup: t.procedure
    .input(
      v.object({
        serviceDeskId: v.string(),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PagedDTORequestTypeGroupDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
