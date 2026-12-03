import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AccountIdEmailRecordArraySchema,
  AccountIdEmailRecordSchema,
  AsyncContentBodyArraySchema,
  AsyncContentBodySchema,
  AsyncIdArraySchema,
  AsyncIdSchema,
  AuditRecordArraySchema,
  AuditRecordCreateSchema,
  AuditRecordSchema,
  AvailableContentStatesSchema,
  BlueprintTemplateArraySchema,
  BulkContentBodyConversionInputSchema,
  BulkUserLookupArraySchema,
  ContainerSchema,
  ContentArraySchema,
  ContentBodyCreateSchema,
  ContentBodySchema,
  ContentChildrenSchema,
  ContentIdSchema,
  ContentLookAndFeelSchema,
  ContentRestrictionAddOrUpdateArraySchema,
  ContentRestrictionArraySchema,
  ContentRestrictionSchema,
  ContentSchema,
  ContentStateResponseSchema,
  ContentStateSchema,
  ContentStateSettingsSchema,
  ContentTemplateArraySchema,
  ContentTemplateCreateSchema,
  ContentTemplateSchema,
  ContentTemplateUpdateSchema,
  CopyPageHierarchyTitleOptionsSchema,
  CopyPageRequestDestinationSchema,
  GenericLinksSchema,
  GroupArrayWithLinksSchema,
  GroupNameSchema,
  GroupSchema,
  HeaderLookAndFeelSchema,
  HorizontalHeaderLookAndFeelSchema,
  LabelArraySchema,
  LabelCreateArraySchema,
  LabelCreateSchema,
  LabelDetailsSchema,
  LongTaskSchema,
  LongTaskStatusArraySchema,
  LongTaskStatusWithLinksSchema,
  LookAndFeelSelectionSchema,
  LookAndFeelSettingsSchema,
  LookAndFeelWithLinksSchema,
  MacroInstanceSchema,
  MenusLookAndFeelSchema,
  PermissionCheckResponseSchema,
  PermissionSubjectSchema,
  PermissionSubjectWithGroupIdSchema,
  RelationArraySchema,
  RelationSchema,
  RetentionPeriodSchema,
  SearchPageResponseSearchResultSchema,
  SpaceCreateSchema,
  SpaceDescriptionCreateSchema,
  SpacePermissionV2Schema,
  SpaceSchema,
  SpaceSettingsSchema,
  SpaceWatchArraySchema,
  SystemInfoEntitySchema,
  ThemeArraySchema,
  ThemeSchema,
  UserAnonymousSchema,
  UserArraySchema,
  UserPropertyKeyArraySchema,
  UserPropertySchema,
  UserSchema,
  UserWatchSchema,
  VersionSchema,
  WatchArraySchema,
} from '../components'

const t = initTRPC.create()

export const wikiRouter = t.router({
  getWikiRestApiAudit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          searchString: Schema.optionalKey(Schema.String),
          start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1000)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuditRecordArraySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiAudit: t.procedure
    .input(Schema.toStandardSchemaV1(AuditRecordCreateSchema))
    .output(Schema.toStandardSchemaV1(AuditRecordSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiAuditExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          searchString: Schema.optionalKey(Schema.String),
          format: Schema.Literals(['csv', 'zip']).pipe(
            Schema.withDecodingDefault(Effect.succeed('csv')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiAuditRetention: t.procedure
    .output(Schema.toStandardSchemaV1(RetentionPeriodSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiAuditRetention: t.procedure
    .input(Schema.toStandardSchemaV1(RetentionPeriodSchema))
    .output(Schema.toStandardSchemaV1(RetentionPeriodSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiAuditSince: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.Union([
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
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(3n))),
          units: Schema.Literals([
            'NANOS',
            'MICROS',
            'MILLIS',
            'SECONDS',
            'MINUTES',
            'HOURS',
            'HALF_DAYS',
            'DAYS',
            'WEEKS',
            'MONTHS',
            'YEARS',
            'DECADES',
            'CENTURIES',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('MONTHS'))),
          searchString: Schema.optionalKey(Schema.String),
          start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1000)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuditRecordArraySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pages: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.Union([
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
                  )
                  .annotate({ description: 'The `id` of the page to be archived.' }),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LongTaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentBlueprintInstanceDraftId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          draftId: Schema.String,
          status: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('draft'))),
          expand: Schema.optionalKey(Schema.Array(Schema.String)),
          version: Schema.Struct({
            number: Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The version number. Set this to `1`.',
            }),
          }).annotate({ description: 'The version for the new content.' }),
          title: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description:
              "The title of the content. If you don't want to change the title,\nset this to the current title of the draft.",
          }),
          type: Schema.Literal('page').annotate({
            description: 'The type of content. Set this to `page`.',
          }),
          space: Schema.optionalKey(
            Schema.Struct({
              key: Schema.String.annotate({ description: 'The key of the space' }),
            }).annotate({ description: 'The space for the content.' }),
          ),
          ancestors: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.Struct({
                  id: Schema.String.annotate({ description: 'The content ID of the ancestor.' }),
                }),
              ),
            ).annotate({
              description:
                'The new ancestor (i.e. parent page) for the content. If you have\nspecified an ancestor, you must also specify a `space` property\nin the request body for the space that the ancestor is in.\n\nNote, if you specify more than one ancestor, the last ID in the array\nwill be selected as the parent page for the content.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentBlueprintInstanceDraftId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          draftId: Schema.String,
          status: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('draft'))),
          expand: Schema.optionalKey(Schema.Array(Schema.String)),
          version: Schema.Struct({
            number: Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The version number. Set this to `1`.',
            }),
          }).annotate({ description: 'The version for the new content.' }),
          title: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description:
              "The title of the content. If you don't want to change the title,\nset this to the current title of the draft.",
          }),
          type: Schema.Literal('page').annotate({
            description: 'The type of content. Set this to `page`.',
          }),
          space: Schema.optionalKey(
            Schema.Struct({
              key: Schema.String.annotate({ description: 'The key of the space' }),
            }).annotate({ description: 'The space for the content.' }),
          ),
          ancestors: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.Struct({
                  id: Schema.String.annotate({ description: 'The content ID of the ancestor.' }),
                }),
              ),
            ).annotate({
              description:
                'The new ancestor (i.e. parent page) for the content. If you have\nspecified an ancestor, you must also specify a `space` property\nin the request body for the space that the ancestor is in.\n\nNote, if you specify more than one ancestor, the last ID in the array\nwill be selected as the parent page for the content.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cql: Schema.String,
          cqlcontext: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(Schema.Array(Schema.String)),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentArraySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdPageTree: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(LongTaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentPageIdMovePositionTargetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageId: Schema.String,
          position: Schema.Literals(['before', 'after', 'append']),
          targetId: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ pageId: Schema.optionalKey(ContentIdSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentIdChildAttachment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          status: Schema.Literals(['current', 'draft']).pipe(
            Schema.withDecodingDefault(Effect.succeed('current')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentArraySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdChildAttachment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          status: Schema.Literals(['current', 'draft']).pipe(
            Schema.withDecodingDefault(Effect.succeed('current')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentArraySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentIdChildAttachmentAttachmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          attachmentId: Schema.String,
          type: Schema.String.annotate({ description: 'Set this to "attachment"' }),
          status: Schema.optionalKey(Schema.String),
          title: Schema.optionalKey(Schema.String),
          container: Schema.optionalKey(ContainerSchema),
          metadata: Schema.optionalKey(
            Schema.Struct({ mediaType: Schema.optionalKey(Schema.String) }),
          ),
          extensions: Schema.optionalKey(Schema.Struct({})),
          version: VersionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdChildAttachmentAttachmentIdData: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, attachmentId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ContentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdChildAttachmentAttachmentIdDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          attachmentId: Schema.String,
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          status: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdDescendant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['attachment', 'comment', 'page'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentChildrenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdDescendantType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          type: Schema.Literals(['page', 'comment', 'attachment']),
          depth: Schema.Literals([
            'all',
            'root',
            '<any positive integer argument in the range of 1 and 100>',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          expand: Schema.optionalKey(Schema.Array(Schema.String)),
          start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentArraySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdHistoryVersionMacroIdMacroId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.Number.check(Schema.isInt32()),
          macroId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MacroInstanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertTo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.Number.check(Schema.isInt32()),
          macroId: Schema.String,
          to: Schema.String,
          expand: Schema.optionalKey(Schema.Array(Schema.String)),
          spaceKeyContext: Schema.optionalKey(Schema.String),
          embeddedContentRender: Schema.Literals(['current', 'version-at-save']).pipe(
            Schema.withDecodingDefault(Effect.succeed('current')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncTo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.Number.check(Schema.isInt32()),
          macroId: Schema.String,
          to: Schema.Literals(['export_view', 'view', 'styled_view']),
          expand: Schema.optionalKey(Schema.Array(Schema.String)),
          allowCache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          spaceKeyContext: Schema.optionalKey(Schema.String),
          embeddedContentRender: Schema.Literals(['current', 'version-at-save']).pipe(
            Schema.withDecodingDefault(Effect.succeed('current')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AsyncIdSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdLabel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          body: Schema.Union([LabelCreateArraySchema, LabelCreateSchema]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelArraySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdLabel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdLabelLabel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, label: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdNotificationChildCreated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WatchArraySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdNotificationCreated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpaceWatchArraySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdPagehierarchyCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          copyAttachments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'If set to `true`, attachments are copied to the destination page.',
          }),
          copyPermissions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'If set to `true`, page permissions are copied to the destination page.',
          }),
          copyProperties: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'If set to `true`, content properties are copied to the destination page.',
          }),
          copyLabels: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'If set to `true`, labels are copied to the destination page.',
          }),
          copyCustomContents: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'If set to `true`, custom contents are copied to the destination page.',
          }),
          copyDescendants: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'If set to `true`, descendants are copied to the destination page.',
          }),
          destinationPageId: ContentIdSchema,
          titleOptions: Schema.optionalKey(CopyPageHierarchyTitleOptionsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LongTaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          expand: Schema.optionalKey(Schema.Array(Schema.String)),
          copyAttachments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'If set to `true`, attachments are copied to the destination page.',
          }),
          copyPermissions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'If set to `true`, page permissions are copied to the destination page.',
          }),
          copyProperties: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'If set to `true`, content properties are copied to the destination page.',
          }),
          copyLabels: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'If set to `true`, labels are copied to the destination page.',
          }),
          copyCustomContents: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'If set to `true`, custom contents are copied to the destination page.',
          }),
          destination: CopyPageRequestDestinationSchema,
          pageTitle: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If defined, this will replace the title of the destination page.',
            }),
          ),
          body: Schema.optionalKey(
            Schema.Struct({
              storage: Schema.optionalKey(ContentBodyCreateSchema),
              editor2: Schema.optionalKey(ContentBodyCreateSchema),
            }).annotate({
              description: 'If defined, this will replace the body of the destination page.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdPermissionCheck: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          subject: PermissionSubjectWithGroupIdSchema,
          operation: Schema.Literals(['read', 'update', 'delete']).annotate({
            description: 'The content permission operation to check.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionCheckResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdRestriction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'restrictions.user',
                'read.restrictions.user',
                'update.restrictions.user',
                'restrictions.group',
                'read.restrictions.group',
                'update.restrictions.group',
                'content',
              ]),
            ),
          ),
          start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentRestrictionArraySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentIdRestriction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'restrictions.user',
                'read.restrictions.user',
                'update.restrictions.user',
                'restrictions.group',
                'read.restrictions.group',
                'update.restrictions.group',
                'content',
              ]),
            ),
          ),
          body: ContentRestrictionAddOrUpdateArraySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentRestrictionArraySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdRestriction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'restrictions.user',
                'read.restrictions.user',
                'update.restrictions.user',
                'restrictions.group',
                'read.restrictions.group',
                'update.restrictions.group',
                'content',
              ]),
            ),
          ),
          body: ContentRestrictionAddOrUpdateArraySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentRestrictionArraySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdRestriction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'restrictions.user',
                'read.restrictions.user',
                'update.restrictions.user',
                'restrictions.group',
                'read.restrictions.group',
                'update.restrictions.group',
                'content',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentRestrictionArraySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdRestrictionByOperation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['restrictions.user', 'restrictions.group', 'content'])),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(
          Schema.String,
          Schema.Struct({
            operationType: Schema.optionalKey(ContentRestrictionSchema),
            _links: Schema.optionalKey(GenericLinksSchema),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdRestrictionByOperationOperationKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          operationKey: Schema.Literals(['read', 'update']),
          expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['restrictions.user', 'restrictions.group', 'content'])),
          ),
          start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentRestrictionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          operationKey: Schema.Literals(['read', 'update']),
          groupId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          operationKey: Schema.Literals(['read', 'update']),
          groupId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          operationKey: Schema.Literals(['read', 'update']),
          groupId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdRestrictionByOperationOperationKeyUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          operationKey: Schema.String,
          key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentIdRestrictionByOperationOperationKeyUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          operationKey: Schema.String,
          key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdRestrictionByOperationOperationKeyUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          operationKey: Schema.Literals(['read', 'update']),
          key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          status: Schema.Literals(['current', 'draft', 'archived']).pipe(
            Schema.withDecodingDefault(Effect.succeed('current')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentStateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentIdState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          status: Schema.Literals(['current', 'draft']),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of content state. Maximum 20 characters.',
            }),
          ),
          color: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Color of state. Must be in 6 digit hex form (#FFFFFF). The default colors offered in the UI are:\n #ff7452 (red),\n #2684ff (blue),\n #ffc400 (yellow),\n #57d9a3 (green), and\n #8777d9 (purple)',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentStateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          status: Schema.optionalKey(Schema.Literals(['current', 'draft'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentStateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdStateAvailable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AvailableContentStatesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          expand: Schema.optionalKey(Schema.Array(Schema.String)),
          operationKey: Schema.Literal('restore').annotate({ description: "Set to 'restore'." }),
          params: Schema.Struct({
            versionNumber: Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The version number to be restored.',
            }),
            message: Schema.String.annotate({ description: 'Description for the version.' }),
            restoreTitle: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({
              description:
                'If true, the content title will be the same as the title from the version restored. Defaults to `false`.',
            }),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdVersionVersionNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, versionNumber: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentStates: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ContentStateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentbodyConvertAsyncTo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          to: Schema.Literal('export_view'),
          expand: Schema.optionalKey(Schema.Array(Schema.String)),
          spaceKeyContext: Schema.optionalKey(Schema.String),
          contentIdContext: Schema.optionalKey(Schema.String),
          allowCache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          embeddedContentRender: Schema.Literals(['current', 'version-at-save']).pipe(
            Schema.withDecodingDefault(Effect.succeed('current')),
          ),
          value: Schema.String.annotate({
            description: 'The body of the content in the relevant format.',
          }),
          representation: Schema.Literals([
            'view',
            'export_view',
            'styled_view',
            'storage',
            'editor',
            'editor2',
            'anonymous_export_view',
            'wiki',
            'atlas_doc_format',
            'plain',
            'raw',
          ]).annotate({
            description:
              "The content format type. Set the value of this property to\nthe name of the format being used, e.g. 'storage'.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AsyncIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentbodyConvertAsyncId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AsyncContentBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentbodyConvertAsyncBulkTasks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.Array(Schema.String) })))
    .output(Schema.toStandardSchemaV1(AsyncContentBodyArraySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentbodyConvertAsyncBulkTasks: t.procedure
    .input(Schema.toStandardSchemaV1(BulkContentBodyConversionInputSchema))
    .output(Schema.toStandardSchemaV1(AsyncIdArraySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiLabel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          type: Schema.optionalKey(
            Schema.Literals(['page', 'blogpost', 'attachment', 'page_template']),
          ),
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(200)),
          ),
          accessType: Schema.optionalKey(Schema.Literals(['user', 'admin', 'site-admin'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupArrayWithLinksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiGroup: t.procedure
    .input(Schema.toStandardSchemaV1(GroupNameSchema))
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiGroupById: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiGroupById: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiGroupPicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(200)),
          ),
          shouldReturnTotalSize: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupArrayWithLinksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiGroupGroupIdMembersByGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String,
          start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(200)),
          ),
          shouldReturnTotalSize: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['operations', 'personalSpace', 'isExternalCollaborator']),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserArraySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiGroupUserByGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: Schema.String, accountId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiGroupUserByGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String,
          accountId: Schema.String,
          key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiLongtask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LongTaskStatusArraySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiLongtaskId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(LongTaskStatusWithLinksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          relationName: Schema.String,
          sourceType: Schema.Literals(['user', 'content', 'space']),
          sourceKey: Schema.String,
          targetType: Schema.Literals(['user', 'content', 'space']),
          sourceStatus: Schema.optionalKey(Schema.String),
          targetStatus: Schema.optionalKey(Schema.String),
          sourceVersion: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          targetVersion: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['relationData', 'source', 'target'])),
          ),
          start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RelationArraySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          relationName: Schema.String,
          sourceType: Schema.Literals(['user', 'content', 'space']),
          sourceKey: Schema.String,
          targetType: Schema.Literals(['user', 'content', 'space']),
          targetKey: Schema.String,
          sourceStatus: Schema.optionalKey(Schema.String),
          targetStatus: Schema.optionalKey(Schema.String),
          sourceVersion: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          targetVersion: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['relationData', 'source', 'target'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RelationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          relationName: Schema.String,
          sourceType: Schema.Literals(['user', 'content', 'space']),
          sourceKey: Schema.String,
          targetType: Schema.Literals(['user', 'content', 'space']),
          targetKey: Schema.String,
          sourceStatus: Schema.optionalKey(Schema.String),
          targetStatus: Schema.optionalKey(Schema.String),
          sourceVersion: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          targetVersion: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RelationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          relationName: Schema.String,
          sourceType: Schema.Literals(['user', 'content', 'space']),
          sourceKey: Schema.String,
          targetType: Schema.Literals(['user', 'content', 'space']),
          targetKey: Schema.String,
          sourceStatus: Schema.optionalKey(Schema.String),
          targetStatus: Schema.optionalKey(Schema.String),
          sourceVersion: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          targetVersion: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          relationName: Schema.String,
          sourceType: Schema.Literals(['user', 'content', 'space']),
          targetType: Schema.Literals(['user', 'content', 'space']),
          targetKey: Schema.String,
          sourceStatus: Schema.optionalKey(Schema.String),
          targetStatus: Schema.optionalKey(Schema.String),
          sourceVersion: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          targetVersion: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['relationData', 'source', 'target'])),
          ),
          start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RelationArraySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cql: Schema.String,
          cqlcontext: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
          next: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          prev: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
          start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          includeArchivedSpaces: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          excludeCurrentSpaces: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          excerpt: Schema.Literals([
            'highlight',
            'indexed',
            'none',
            'highlight_unescaped',
            'indexed_unescaped',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('highlight'))),
          sitePermissionTypeFilter: Schema.Literals(['all', 'externalCollaborator', 'none']).pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ),
          _: Schema.optionalKey(
            Schema.Union([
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
          ),
          expand: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchPageResponseSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSearchUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cql: Schema.String,
          start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
          expand: Schema.optionalKey(Schema.Array(Schema.String)),
          sitePermissionTypeFilter: Schema.Literals(['all', 'externalCollaborator', 'none']).pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchPageResponseSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSettingsLookandfeel: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(LookAndFeelSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiSettingsLookandfeel: t.procedure
    .input(Schema.toStandardSchemaV1(LookAndFeelSelectionSchema))
    .output(Schema.toStandardSchemaV1(LookAndFeelSelectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiSettingsLookandfeelCustom: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceKey: Schema.optionalKey(Schema.String),
          headings: Schema.Struct({ color: Schema.String }),
          links: Schema.Struct({ color: Schema.String }),
          menus: MenusLookAndFeelSchema,
          header: HeaderLookAndFeelSchema,
          horizontalHeader: Schema.optionalKey(HorizontalHeaderLookAndFeelSchema),
          content: ContentLookAndFeelSchema,
          bordersAndDividers: Schema.Struct({ color: Schema.String }),
          spaceReference: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LookAndFeelWithLinksSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiSettingsLookandfeelCustom: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSettingsSystemInfo: t.procedure
    .output(Schema.toStandardSchemaV1(SystemInfoEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSettingsTheme: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ThemeArraySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSettingsThemeSelected: t.procedure
    .output(Schema.toStandardSchemaV1(ThemeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSettingsThemeThemeKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ themeKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(ThemeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiSpace: t.procedure
    .input(Schema.toStandardSchemaV1(SpaceCreateSchema))
    .output(Schema.toStandardSchemaV1(SpaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiSpacePrivate: t.procedure
    .input(Schema.toStandardSchemaV1(SpaceCreateSchema))
    .output(Schema.toStandardSchemaV1(SpaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiSpaceSpaceKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceKey: Schema.String,
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ),
            ).annotate({ description: 'The updated name of the space.' }),
          ),
          description: Schema.optionalKey(SpaceDescriptionCreateSchema),
          homepage: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description: 'The updated homepage for this space',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'The updated type for this space.' }),
          ),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The updated status for this space.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiSpaceSpaceKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(LongTaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiSpaceSpaceKeyPermission: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceKey: Schema.String,
          subject: PermissionSubjectSchema,
          operation: Schema.Struct({
            key: Schema.Literals([
              'administer',
              'archive',
              'copy',
              'create',
              'delete',
              'export',
              'move',
              'purge',
              'purge_version',
              'read',
              'restore',
              'restrict_content',
              'update',
              'use',
            ]),
            target: Schema.Literals([
              'page',
              'blogpost',
              'comment',
              'attachment',
              'space',
            ]).annotate({
              description: 'The space or content type that the operation applies to.',
            }),
          }),
          _links: Schema.optionalKey(GenericLinksSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpacePermissionV2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiSpaceSpaceKeyPermissionCustomContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceKey: Schema.String,
          subject: PermissionSubjectSchema,
          operations: Schema.Array(
            Schema.Struct({
              key: Schema.Literals(['read', 'create', 'delete']).annotate({
                description: 'The operation type',
              }),
              target: Schema.String.annotate({ description: 'The custom content type' }),
              access: Schema.Boolean.annotate({ description: 'Grant or restrict access' }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiSpaceSpaceKeyPermissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ spaceKey: Schema.String, id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeySettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(SpaceSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiSpaceSpaceKeySettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceKey: Schema.String,
          routeOverrideEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Defines whether an override for the space home should be used. This is\nused in conjunction with a space theme provided by an app. For\nexample, if this property is set to true, a theme can display a page\nother than the space homepage when users visit the root URL for a\nspace. This property allows apps to provide content-only theming\nwithout overriding the space home.',
            }),
          ),
          contentMode: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['standard', 'compact'])).annotate({
              description:
                'The content rendering mode for the space. Controls spacing and typography\nin the editor and renderer. Valid values are "standard" and "compact".\nWhen set to "compact", content is rendered more densely with smaller\nspacing and typography.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpaceSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeyState: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(ContentStateSchema).annotate({
          description: 'Space suggested content states that users can choose from',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeyStateSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(ContentStateSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeyStateContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceKey: Schema.String,
          'state-id': Schema.Number.check(Schema.isInt32()),
          expand: Schema.optionalKey(Schema.Array(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentArraySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeyTheme: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(ThemeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiSpaceSpaceKeyTheme: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceKey: Schema.String,
          themeKey: Schema.String.annotate({
            description: 'The key of the theme to be set as the space theme.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ThemeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiSpaceSpaceKeyTheme: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeyWatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceKey: Schema.String,
          start: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpaceWatchArraySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeyLabel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceKey: Schema.String,
          prefix: Schema.optionalKey(Schema.Literals(['global', 'my', 'team'])),
          start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelArraySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiSpaceSpaceKeyLabel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ spaceKey: Schema.String, body: Schema.Array(LabelCreateSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelArraySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiSpaceSpaceKeyLabel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceKey: Schema.String,
          name: Schema.String,
          prefix: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(ContentTemplateUpdateSchema))
    .output(Schema.toStandardSchemaV1(ContentTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(ContentTemplateCreateSchema))
    .output(Schema.toStandardSchemaV1(ContentTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiTemplateBlueprint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceKey: Schema.optionalKey(Schema.String),
          start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
          expand: Schema.optionalKey(Schema.Array(Schema.Literals(['body', 'body.storage']))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BlueprintTemplateArraySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiTemplatePage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceKey: Schema.optionalKey(Schema.String),
          start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
          expand: Schema.optionalKey(Schema.Array(Schema.Literals(['body', 'body.storage']))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentTemplateArraySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiTemplateContentTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentTemplateId: Schema.String,
          expand: Schema.optionalKey(Schema.Array(Schema.Literals(['body', 'body.storage']))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiTemplateContentTemplateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ contentTemplateId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['operations', 'personalSpace', 'isExternalCollaborator']),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserAnonymous: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ expand: Schema.optionalKey(Schema.Array(Schema.Literal('operations'))) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserAnonymousSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserCurrent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['operations', 'personalSpace', 'isExternalCollaborator']),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserMemberof: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupArrayWithLinksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['operations', 'personalSpace', 'isExternalCollaborator']),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkUserLookupArraySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserWatchContentContentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentId: Schema.String,
          key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserWatchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiUserWatchContentContentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentId: Schema.String,
          key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiUserWatchContentContentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentId: Schema.String,
          key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserWatchLabelLabelName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          labelName: Schema.String,
          key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserWatchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiUserWatchLabelLabelName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          labelName: Schema.String,
          key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiUserWatchLabelLabelName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          labelName: Schema.String,
          key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserWatchSpaceSpaceKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceKey: Schema.String,
          key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserWatchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiUserWatchSpaceSpaceKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceKey: Schema.String,
          key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiUserWatchSpaceSpaceKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceKey: Schema.String,
          key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserEmail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })))
    .output(Schema.toStandardSchemaV1(AccountIdEmailRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserEmailBulk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.Array(Schema.String) })))
    .output(Schema.toStandardSchemaV1(AccountIdEmailRecordArraySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestAtlassianConnect1AppModuleDynamic: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWikiRestAtlassianConnect1AppModuleDynamic: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteWikiRestAtlassianConnect1AppModuleDynamic: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ moduleKey: Schema.Array(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiAnalyticsContentContentIdViews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ contentId: Schema.String, fromDate: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'The content ID.' }),
          ),
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of views for the content.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiAnalyticsContentContentIdViewers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ contentId: Schema.String, fromDate: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'The content ID.' }),
          ),
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of distinct viewers for the content.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserUserIdProperty: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(25),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(5))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserPropertyKeyArraySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserUserIdPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          key: Schema.String.check(Schema.isPattern(/^[-_a-zA-Z0-9]+$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserPropertySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiUserUserIdPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          key: Schema.String.check(Schema.isPattern(/^[-_a-zA-Z0-9]+$/)),
          value: Schema.Struct({}).annotate({ description: 'The value of the user property.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiUserUserIdPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          key: Schema.String.check(Schema.isPattern(/^[-_a-zA-Z0-9]+$/)),
          value: Schema.Struct({}).annotate({ description: 'The value of the user property.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiUserUserIdPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          key: Schema.String.check(Schema.isPattern(/^[-_a-zA-Z0-9]+$/)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
