import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedDTOAssetsWorkspaceDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiCustomer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          strictConflictStatusCode: Schema.optionalKey(Schema.Boolean),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: "Customer's name for display in the UI." }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ description: "Customer's email address." }),
          ),
          fullName: Schema.optionalKey(
            Schema.String.annotate({ description: "Deprecated, please use 'displayName'." }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiCustomerSkipPermissionCheck: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          strictConflictStatusCode: Schema.optionalKey(Schema.Boolean),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: "Customer's name for display in the UI." }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ description: "Customer's email address." }),
          ),
          fullName: Schema.optionalKey(
            Schema.String.annotate({ description: "Deprecated, please use 'displayName'." }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestServicedeskapiCustomerUserAccountIdRevokePortalOnlyAccess: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiInfo: t.procedure
    .output(Schema.toStandardSchemaV1(SoftwareInfoDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiInsightWorkspace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedDTOInsightWorkspaceDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiKnowledgebaseArticle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          highlight: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          cursor: Schema.optionalKey(Schema.String),
          prev: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedDTOArticleDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiKnowledgebaseArticleViewPageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiOrganization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          accountId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedDTOOrganizationDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiOrganization: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationCreateDTOSchema))
    .output(Schema.toStandardSchemaV1(OrganizationDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiOrganizationOrganizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiOrganizationOrganizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiOrganizationOrganizationIdProperty: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(PropertyKeysSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, propertyKey: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityPropertySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          propertyKey: Schema.String,
          body: Schema.Unknown,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, propertyKey: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiOrganizationOrganizationIdUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.Number.check(Schema.isInt32()),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedDTOUserDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiOrganizationOrganizationIdUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.Number.check(Schema.isInt32()),
          accountIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of customers, specific by account IDs, to add to or remove from the organization.',
            }),
          ),
          usernames: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiOrganizationOrganizationIdUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.Number.check(Schema.isInt32()),
          accountIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of customers, specific by account IDs, to add to or remove from the organization.',
            }),
          ),
          usernames: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchTerm: Schema.optionalKey(Schema.String),
          requestOwnership: Schema.Array(
            Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          ),
          requestStatus: Schema.optionalKey(Schema.String),
          approvalStatus: Schema.optionalKey(Schema.String),
          organizationId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          serviceDeskId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          requestTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          expand: Schema.Array(Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('')))),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedDTOCustomerRequestDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequest: t.procedure
    .input(Schema.toStandardSchemaV1(RequestCreateDTOSchema))
    .output(Schema.toStandardSchemaV1(CustomerRequestDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequestValidate: t.procedure
    .input(Schema.toStandardSchemaV1(RequestCreateDTOSchema))
    .output(Schema.toStandardSchemaV1(RequestValidationResultDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          expand: Schema.Array(Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('')))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerRequestDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyApproval: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          issueIdOrKey: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedDTOApprovalDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          approvalId: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApprovalDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          approvalId: Schema.Number.check(Schema.isInt32()),
          decision: Schema.optionalKey(
            Schema.Literals(['approve', 'decline']).annotate({
              description: 'Response to the approval request.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApprovalDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyAttachment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedDTOAttachmentDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequestIssueIdOrKeyAttachment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          additionalComment: Schema.optionalKey(
            AdditionalCommentDTOSchema.annotate({
              description: 'Additional content of the comment',
            }),
          ),
          public: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Controls whether the comment and its attachments are visible to customers',
            }),
          ),
          temporaryAttachmentIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of IDs for the temporary attachments to be added to the customer request.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentCreateResultDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          attachmentId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          attachmentId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyComment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          public: Schema.optionalKey(Schema.Boolean),
          internal: Schema.optionalKey(Schema.Boolean),
          expand: Schema.Array(Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('')))),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedDTOCommentDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequestIssueIdOrKeyComment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          body: Schema.optionalKey(
            Schema.String.annotate({ description: 'Content of the comment.' }),
          ),
          public: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether the comment is public (true) or private/internal (false).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyCommentCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          commentId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          expand: Schema.Array(Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('')))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          commentId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedDTOAttachmentDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyNotification: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(RequestNotificationSubscriptionDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestServicedeskapiRequestIssueIdOrKeyNotification: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiRequestIssueIdOrKeyNotification: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyParticipant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedDTOUserDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequestIssueIdOrKeyParticipant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          accountIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of users, specified by account IDs, to add to or remove as participants in the request.',
            }),
          ),
          usernames: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedDTOUserDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiRequestIssueIdOrKeyParticipant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          accountIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of users, specified by account IDs, to add to or remove as participants in the request.',
            }),
          ),
          usernames: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedDTOUserDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeySla: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedDTOSlaInformationDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          slaMetricId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SlaInformationDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedDTOCustomerRequestStatusDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyTransition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedDTOCustomerTransitionDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequestIssueIdOrKeyTransition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          additionalComment: Schema.optionalKey(
            AdditionalCommentDTOSchema.annotate({
              description: 'Comment explaining the reason for the transition.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of the transition to be performed.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestRequestIdOrKeyFeedback: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ requestIdOrKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(CSATFeedbackFullDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequestRequestIdOrKeyFeedback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requestIdOrKey: Schema.String,
          comment: Schema.optionalKey(
            AdditionalCommentDTOSchema.annotate({
              description: '(Optional) The comment provided with this feedback.',
            }),
          ),
          rating: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'A numeric representation of the rating, this must be an integer value between 1 and 5.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Indicates the type of feedback, supported values: `csat`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CSATFeedbackFullDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiRequestRequestIdOrKeyFeedback: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ requestIdOrKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequesttype: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchQuery: Schema.optionalKey(Schema.String),
          serviceDeskId: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          expand: Schema.Array(Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('')))),
          includeHiddenRequestTypesInSearch: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          restrictionStatus: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedDTORequestTypeDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedesk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedDTOServiceDeskDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceDeskId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ServiceDeskDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdAttachTemporaryFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceDeskId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdCustomer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceDeskId: Schema.String,
          query: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedDTOUserDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdCustomer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceDeskId: Schema.String,
          accountIds: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isUnique())
              .annotate({
                description:
                  'List of users, specified by account IDs, to add to or remove from a service desk.',
              }),
          ),
          usernames: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isUnique())
              .annotate({
                description:
                  'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
              }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiServicedeskServiceDeskIdCustomer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceDeskId: Schema.String,
          accountIds: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isUnique())
              .annotate({
                description:
                  'List of users, specified by account IDs, to add to or remove from a service desk.',
              }),
          ),
          usernames: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isUnique())
              .annotate({
                description:
                  'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
              }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdCustomerInvite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceDeskId: Schema.String,
          strictConflictStatusCode: Schema.optionalKey(Schema.Boolean),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: "Customer's name for display in the UI." }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ description: "Customer's email address." }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdCustomerSkipPermissionCheck: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceDeskId: Schema.String,
          accountIds: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isUnique())
              .annotate({
                description:
                  'List of users, specified by account IDs, to add to or remove from a service desk.',
              }),
          ),
          usernames: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isUnique())
              .annotate({
                description:
                  'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceDeskId: Schema.String,
          query: Schema.String,
          highlight: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          cursor: Schema.optionalKey(Schema.String),
          prev: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedDTOArticleDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdOrganization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceDeskId: Schema.String,
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          accountId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedDTOOrganizationDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdOrganization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceDeskId: Schema.String,
          organizationId: Schema.Number.check(Schema.isInt32()).annotate({
            description:
              "List of organizations, specified by 'ID' field values, to add to or remove from the service desk.",
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiServicedeskServiceDeskIdOrganization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceDeskId: Schema.String,
          organizationId: Schema.Number.check(Schema.isInt32()).annotate({
            description:
              "List of organizations, specified by 'ID' field values, to add to or remove from the service desk.",
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdQueue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceDeskId: Schema.String,
          includeCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedDTOQueueDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdQueueQueueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceDeskId: Schema.String,
          queueId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          includeCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QueueDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceDeskId: Schema.String,
          queueId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedDTOIssueBeanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdRequesttype: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceDeskId: Schema.String,
          groupId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          expand: Schema.Array(Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('')))),
          searchQuery: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          includeHiddenRequestTypesInSearch: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          restrictionStatus: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedDTORequestTypeDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdRequesttype: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceDeskId: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the request type on the service desk.',
            }),
          ),
          helpText: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Help text for the request type on the service desk.',
            }),
          ),
          issueTypeId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the request type to add to the service desk.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the request type on the service desk.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestTypeDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdRequesttypePermissionsCheck: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceDeskId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The account ID of a user.' }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.Literals(['canCreateRequest', 'canAdminister'])).annotate({
              description: 'List of requested permissions.',
            }),
          ),
          requestTypeIds: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'List of request type IDs.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestTypePermissionCheckResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceDeskId: Schema.String,
          requestTypeId: Schema.String,
          expand: Schema.Array(Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('')))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestTypeDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceDeskId: Schema.String,
          requestTypeId: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceDeskId: Schema.String,
          requestTypeId: Schema.Number.check(Schema.isInt32()),
          expand: Schema.Array(Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('')))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerRequestCreateMetaDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdProperty: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requestTypeId: Schema.Number.check(Schema.isInt32()),
          serviceDeskId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PropertyKeysSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKey:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            serviceDeskId: Schema.String,
            requestTypeId: Schema.Number.check(Schema.isInt32()),
            propertyKey: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(EntityPropertySchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKey:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            serviceDeskId: Schema.String,
            requestTypeId: Schema.Number.check(Schema.isInt32()),
            propertyKey: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Unknown))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKey:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            serviceDeskId: Schema.String,
            requestTypeId: Schema.Number.check(Schema.isInt32()),
            propertyKey: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRestServicedeskapiServicedeskServiceDeskIdRequesttypegroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceDeskId: Schema.String,
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedDTORequestTypeGroupDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
