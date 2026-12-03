import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  ActivateUserResponseSchema,
  AddResourcePermissionsResponseSchema,
  AdditionalResponseFieldTypeSchema,
  BooleanTypeSchema,
  CreateCommentResponseSchema,
  CreateCustomMetadataResponseSchema,
  CreateFolderResponseSchema,
  CreateLabelsResponseSchema,
  CreateNotificationSubscriptionResponseSchema,
  CreateUserResponseSchema,
  CustomMetadataKeyTypeSchema,
  CustomMetadataValueTypeSchema,
  DateRangeTypeSchema,
  DeleteCustomMetadataResponseSchema,
  DeleteLabelsResponseSchema,
  DescribeActivitiesResponseSchema,
  DescribeCommentsResponseSchema,
  DescribeDocumentVersionsResponseSchema,
  DescribeFolderContentsResponseSchema,
  DescribeGroupsResponseSchema,
  DescribeNotificationSubscriptionsResponseSchema,
  DescribeResourcePermissionsResponseSchema,
  DescribeRootFoldersResponseSchema,
  DescribeUsersResponseSchema,
  GetCurrentUserResponseSchema,
  GetDocumentPathResponseSchema,
  GetDocumentResponseSchema,
  GetDocumentVersionResponseSchema,
  GetFolderPathResponseSchema,
  GetFolderResponseSchema,
  GetResourcesResponseSchema,
  InitiateDocumentVersionUploadResponseSchema,
  LongRangeTypeSchema,
  MessageTypeSchema,
  PositiveSizeTypeSchema,
  SearchAncestorIdListSchema,
  SearchCollectionTypeListSchema,
  SearchContentCategoryTypeListSchema,
  SearchLabelListSchema,
  SearchPrincipalTypeListSchema,
  SearchQueryScopeTypeSchema,
  SearchResourceTypeListSchema,
  SearchResourcesResponseSchema,
  SearchSortResultSchema,
  SharePrincipalSchema,
  SharedLabelSchema,
  StorageTypeSchema,
  TextLocaleTypeListSchema,
  UpdateUserResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1DocumentsDocumentIdVersionsVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          VersionId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w,]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          includeCustomMetadata: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDocumentVersionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DocumentsDocumentIdVersionsVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          VersionId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1DocumentsDocumentIdVersionsVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          VersionId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          VersionStatus: Schema.optionalKey(
            Schema.Literal('ACTIVE').annotate({ description: 'The status of the version.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdActivation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UserId: Schema.String.check(
            Schema.isPattern(/[&\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActivateUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersUserIdActivation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UserId: Schema.String.check(
            Schema.isPattern(/[&\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ResourcesResourceIdPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          principalId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[&\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          Limit: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeResourcePermissionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ResourcesResourceIdPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          Principals: Schema.Array(SharePrincipalSchema).annotate({
            description: 'The users, groups, or organization being granted permission.',
          }),
          NotificationOptions: Schema.optionalKey(
            Schema.Struct({
              SendEmail: Schema.optionalKey(
                (() => {
                  const M0 = BooleanTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Boolean value to indicate an email notification should be sent to the recipients.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              EmailMessage: Schema.optionalKey(
                (() => {
                  const M0 = MessageTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Text value to be included in the email body.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description: 'Set of options which defines notification preferences of given action.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddResourcePermissionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ResourcesResourceIdPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DocumentsDocumentIdVersionsVersionIdComment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          VersionId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          ParentId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The ID of the parent comment.' }),
          ),
          ThreadId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The ID of the root comment in the thread.' }),
          ),
          Text: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({ description: 'The text of the comment.' }),
          Visibility: Schema.optionalKey(
            Schema.Literals(['PUBLIC', 'PRIVATE']).annotate({
              description:
                'The visibility of the comment. Options are either PRIVATE, where the comment is visible only to the comment author and document owner and co-owners, or PUBLIC, where the comment is visible to document owners, co-owners, and contributors.',
            }),
          ),
          NotifyCollaborators: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set this parameter to TRUE to send an email out to the document collaborators after the comment is created.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateCommentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ResourcesResourceIdCustomMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          versionid: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          CustomMetadata: Schema.Record(Schema.String, CustomMetadataValueTypeSchema).annotate({
            description: 'Custom metadata in the form of name-value pairs.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateCustomMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ResourcesResourceIdCustomMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          versionId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          keys: Schema.optionalKey(
            Schema.Array(CustomMetadataKeyTypeSchema).check(Schema.isMaxLength(8)),
          ),
          deleteAll: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteCustomMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Folders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\u0020-\u202D\u202F-\uFFFF]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The name of the new folder.' }),
          ),
          ParentFolderId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'The ID of the parent folder.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateFolderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ResourcesResourceIdLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          Labels: Schema.Array(SharedLabelSchema)
            .check(Schema.isMaxLength(20))
            .annotate({ description: 'List of labels to add to the resource.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateLabelsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ResourcesResourceIdLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          labels: Schema.optionalKey(Schema.Array(SharedLabelSchema).check(Schema.isMaxLength(20))),
          deleteAll: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteLabelsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          OrganizationId: Schema.String.check(
            Schema.isPattern(/[&\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
          Limit: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeNotificationSubscriptionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrganizationsOrganizationIdSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          OrganizationId: Schema.String.check(
            Schema.isPattern(/[&\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          Endpoint: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description:
              'The endpoint to receive the notifications. If the protocol is HTTPS, the endpoint is a URL that begins with <code>https</code>.',
          }),
          Protocol: Schema.Literals(['HTTPS', 'SQS']).annotate({
            description:
              'The protocol to use. The supported value is https, which delivers JSON-encoded messages using HTTPS POST.',
          }),
          SubscriptionType: Schema.Literal('ALL').annotate({
            description: 'The notification type.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateNotificationSubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Users: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[&\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          userIds: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[&\w+-.@, ]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          query: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\u0020-\uFFFF]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 512, {
                expected: 'a string of at most 512 characters',
              }),
            ),
          ),
          include: Schema.optionalKey(Schema.Literals(['ALL', 'ACTIVE_PENDING'])),
          order: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
          sort: Schema.optionalKey(
            Schema.Literals([
              'USER_NAME',
              'FULL_NAME',
              'STORAGE_LIMIT',
              'USER_STATUS',
              'STORAGE_USED',
            ]),
          ),
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
          fields: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w,]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          Limit: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeUsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Users: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          OrganizationId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[&\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The ID of the organization.' }),
          ),
          Username: Schema.String.check(
            Schema.isPattern(/[\w\-+.]+(@[a-zA-Z0-9.\-]+\.[a-zA-Z]+)?/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The login name of the user.' }),
          EmailAddress: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The email address of the user.' }),
          ),
          GivenName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'The given name of the user.' }),
          Surname: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'The surname of the user.' }),
          Password: Schema.String.check(
            Schema.isPattern(/[\u0020-\u00FF]+/),
            Schema.makeFilter((input) => [...input].length >= 4, {
              expected: 'a string of at least 4 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({ description: 'The password of the user.' }),
          TimeZoneId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The time zone ID of the user.' }),
          ),
          StorageRule: Schema.optionalKey(
            Schema.Struct({
              StorageAllocatedInBytes: Schema.optionalKey(
                (() => {
                  const M0 = PositiveSizeTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The amount of storage allocated, in bytes.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              StorageType: Schema.optionalKey(
                (() => {
                  const M0 = StorageTypeSchema
                  const M1 = Schema.Unknown.annotate({ description: 'The type of storage.' })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Describes the storage for a user.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DocumentsDocumentIdVersionsVersionIdCommentCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          VersionId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          CommentId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          includeCustomMetadata: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDocumentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DocumentsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1DocumentsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          Name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\u0020-\u202D\u202F-\uFFFF]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The name of the document.' }),
          ),
          ParentFolderId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The ID of the parent folder.' }),
          ),
          ResourceState: Schema.optionalKey(
            Schema.Literals(['ACTIVE', 'RESTORING', 'RECYCLING', 'RECYCLED']).annotate({
              description:
                'The resource state of the document. Only ACTIVE and RECYCLED are supported.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DocumentVersionsDocumentIdVersionsVersionIdDeletePriorVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          VersionId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          deletePriorVersions: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FoldersFolderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FolderId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          includeCustomMetadata: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetFolderResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1FoldersFolderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FolderId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1FoldersFolderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FolderId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          Name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\u0020-\u202D\u202F-\uFFFF]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The name of the folder.' }),
          ),
          ParentFolderId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The ID of the parent folder.' }),
          ),
          ResourceState: Schema.optionalKey(
            Schema.Literals(['ACTIVE', 'RESTORING', 'RECYCLING', 'RECYCLED']).annotate({
              description:
                'The resource state of the folder. Only ACTIVE and RECYCLED are accepted values from the API.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FoldersFolderIdContents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FolderId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          sort: Schema.optionalKey(Schema.Literals(['DATE', 'NAME'])),
          order: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          type: Schema.optionalKey(Schema.Literals(['ALL', 'DOCUMENT', 'FOLDER'])),
          include: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w,]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          Limit: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeFolderContentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1FoldersFolderIdContents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FolderId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrganizationsOrganizationIdSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SubscriptionId: Schema.String.check(
            Schema.isPattern(/[&\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          OrganizationId: Schema.String.check(
            Schema.isPattern(/[&\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UserId: Schema.String.check(
            Schema.isPattern(/[&\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1UsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UserId: Schema.String.check(
            Schema.isPattern(/[&\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          GivenName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'The given name of the user.' }),
          ),
          Surname: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'The surname of the user.' }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals([
              'USER',
              'ADMIN',
              'POWERUSER',
              'MINIMALUSER',
              'WORKSPACESUSER',
            ]).annotate({ description: 'The type of the user.' }),
          ),
          StorageRule: Schema.optionalKey(
            Schema.Struct({
              StorageAllocatedInBytes: Schema.optionalKey(
                (() => {
                  const M0 = PositiveSizeTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The amount of storage allocated, in bytes.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              StorageType: Schema.optionalKey(
                (() => {
                  const M0 = StorageTypeSchema
                  const M1 = Schema.Unknown.annotate({ description: 'The type of storage.' })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Describes the storage for a user.' }),
          ),
          TimeZoneId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The time zone ID of the user.' }),
          ),
          Locale: Schema.optionalKey(
            Schema.Literals([
              'en',
              'fr',
              'ko',
              'de',
              'es',
              'ja',
              'ru',
              'zh_CN',
              'zh_TW',
              'pt_BR',
              'default',
            ]).annotate({ description: 'The locale of the user.' }),
          ),
          GrantPoweruserPrivileges: Schema.optionalKey(
            Schema.Literals(['TRUE', 'FALSE']).annotate({
              description:
                'Boolean value to determine whether the user is granted Power user privileges.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Activities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          endTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          organizationId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[&\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          activityTypes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w,]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[&\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          userId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[&\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          includeIndirectActivities: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\u0000-\u00FF]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 12288, {
                expected: 'a string of at most 12288 characters',
              }),
            ),
          ),
          Limit: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeActivitiesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsDocumentIdVersionsVersionIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          VersionId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\u0000-\u00FF]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          Limit: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeCommentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsDocumentIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
          include: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w,]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          fields: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w,]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          Limit: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeDocumentVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsSearchQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchQuery: Schema.String.check(
            Schema.isPattern(/[\u0020-\uFFFF]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 512, {
              expected: 'a string of at most 512 characters',
            }),
          ),
          organizationId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[&\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\u0000-\u00FF]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          Limit: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeGroupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MeRootAuthentication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          Limit: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeRootFoldersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MeAuthentication: t.procedure
    .output(Schema.toStandardSchemaV1(GetCurrentUserResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsDocumentIdPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.String.check(
            Schema.isPattern(/[&\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
          fields: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w,]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDocumentPathResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FoldersFolderIdPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FolderId: Schema.String.check(
            Schema.isPattern(/[&\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
          fields: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w,]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetFolderPathResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Resources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[&\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          collectionType: Schema.optionalKey(Schema.Literal('SHARED_WITH_ME')),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetResourcesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Documents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The ID of the document.' }),
          ),
          Name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\u0020-\u202D\u202F-\uFFFF]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The name of the document.' }),
          ),
          ContentCreatedTimestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The timestamp when the content of the document was originally created.',
            }),
          ),
          ContentModifiedTimestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The timestamp when the content of the document was modified.',
            }),
          ),
          ContentType: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The content type of the document.' }),
          ),
          DocumentSizeInBytes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The size of the document, in bytes.',
            }),
          ),
          ParentFolderId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The ID of the parent folder.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InitiateDocumentVersionUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ResourcesResourceIdPermissionsPrincipalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          PrincipalId: Schema.String.check(
            Schema.isPattern(/[&\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['USER', 'GROUP', 'INVITE', 'ANONYMOUS', 'ORGANIZATION']),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DocumentVersionsRestoreDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.String.check(
            Schema.isPattern(/[\w+-.@]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Search: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Limit: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
          QueryText: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\u0020-\uFFFF]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 512, {
                expected: 'a string of at most 512 characters',
              }),
            ).annotate({
              description:
                'The String to search for. Searches across different text fields based on request parameters. Use double quotes around the query string for exact phrase matches.',
            }),
          ),
          QueryScopes: Schema.optionalKey(
            Schema.Array(SearchQueryScopeTypeSchema)
              .check(Schema.isMaxLength(2))
              .annotate({
                description:
                  'Filter based on the text field type. A Folder has only a name and no content. A Comment has only content and no name. A Document or Document Version has a name and content',
              }),
          ),
          OrganizationId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[&\w+-.@]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description:
                'Filters based on the resource owner OrgId. This is a mandatory parameter when using Admin SigV4 credentials.',
            }),
          ),
          AdditionalResponseFields: Schema.optionalKey(
            Schema.Array(AdditionalResponseFieldTypeSchema).annotate({
              description:
                'A list of attributes to include in the response. Used to request fields that are not normally returned in a standard response.',
            }),
          ),
          Filters: Schema.optionalKey(
            Schema.Struct({
              TextLocales: Schema.optionalKey(
                (() => {
                  const M0 = TextLocaleTypeListSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Filters by the locale of the content or comment.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              ContentCategories: Schema.optionalKey(
                (() => {
                  const M0 = SearchContentCategoryTypeListSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Filters by content category.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              ResourceTypes: Schema.optionalKey(
                (() => {
                  const M0 = SearchResourceTypeListSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Filters based on entity type.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              Labels: Schema.optionalKey(
                (() => {
                  const M0 = SearchLabelListSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Filter by labels using exact match.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              Principals: Schema.optionalKey(
                (() => {
                  const M0 = SearchPrincipalTypeListSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Filter based on UserIds or GroupIds.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              AncestorIds: Schema.optionalKey(
                (() => {
                  const M0 = SearchAncestorIdListSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Filter based on resource’s path.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              SearchCollectionTypes: Schema.optionalKey(
                (() => {
                  const M0 = SearchCollectionTypeListSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Filter based on file groupings.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              SizeRange: Schema.optionalKey(
                (() => {
                  const M0 = LongRangeTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Filter based on size (in bytes).',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              CreatedRange: Schema.optionalKey(
                (() => {
                  const M0 = DateRangeTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Filter based on resource’s creation timestamp.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              ModifiedRange: Schema.optionalKey(
                (() => {
                  const M0 = DateRangeTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Filter based on resource’s modified timestamp.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Filters results based on entity metadata.' }),
          ),
          OrderBy: Schema.optionalKey(
            Schema.Array(SearchSortResultSchema)
              .check(Schema.isMaxLength(1))
              .annotate({ description: 'Order by results in one or more categories.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResourcesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
