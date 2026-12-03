import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        searchString: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          0,
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          1000,
        ),
      }),
    )
    .output(AuditRecordArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiAudit: t.procedure
    .input(AuditRecordCreateSchema)
    .output(AuditRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiAuditExport: t.procedure
    .input(
      v.object({
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        searchString: v.optional(v.string()),
        format: v.optional(v.picklist(['csv', 'zip']), 'csv'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiAuditRetention: t.procedure.output(RetentionPeriodSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putWikiRestApiAuditRetention: t.procedure
    .input(RetentionPeriodSchema)
    .output(RetentionPeriodSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiAuditSince: t.procedure
    .input(
      v.object({
        number: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          3n,
        ),
        units: v.optional(
          v.picklist([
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
          ]),
          'MONTHS',
        ),
        searchString: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          0,
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          1000,
        ),
      }),
    )
    .output(AuditRecordArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentArchive: t.procedure
    .input(
      v.partial(
        v.object({
          pages: v.array(
            v.object({
              id: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('The `id` of the page to be archived.'),
              ),
            }),
          ),
        }),
      ),
    )
    .output(LongTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentBlueprintInstanceDraftId: t.procedure
    .input(
      v.object({
        draftId: v.string(),
        status: v.optional(v.string(), 'draft'),
        expand: v.optional(v.array(v.string())),
        version: v.pipe(
          v.looseObject({
            number: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('The version number. Set this to `1`.'),
            ),
          }),
          v.description('The version for the new content.'),
        ),
        title: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description(
            "The title of the content. If you don't want to change the title,\nset this to the current title of the draft.",
          ),
        ),
        type: v.pipe(v.literal('page'), v.description('The type of content. Set this to `page`.')),
        space: v.optional(
          v.pipe(
            v.looseObject({ key: v.pipe(v.string(), v.description('The key of the space')) }),
            v.description('The space for the content.'),
          ),
        ),
        ancestors: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.object({
                  id: v.pipe(v.string(), v.description('The content ID of the ancestor.')),
                }),
              ),
            ),
            v.description(
              'The new ancestor (i.e. parent page) for the content. If you have\nspecified an ancestor, you must also specify a `space` property\nin the request body for the space that the ancestor is in.\n\nNote, if you specify more than one ancestor, the last ID in the array\nwill be selected as the parent page for the content.',
            ),
          ),
        ),
      }),
    )
    .output(ContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentBlueprintInstanceDraftId: t.procedure
    .input(
      v.object({
        draftId: v.string(),
        status: v.optional(v.string(), 'draft'),
        expand: v.optional(v.array(v.string())),
        version: v.pipe(
          v.looseObject({
            number: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('The version number. Set this to `1`.'),
            ),
          }),
          v.description('The version for the new content.'),
        ),
        title: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description(
            "The title of the content. If you don't want to change the title,\nset this to the current title of the draft.",
          ),
        ),
        type: v.pipe(v.literal('page'), v.description('The type of content. Set this to `page`.')),
        space: v.optional(
          v.pipe(
            v.looseObject({ key: v.pipe(v.string(), v.description('The key of the space')) }),
            v.description('The space for the content.'),
          ),
        ),
        ancestors: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.object({
                  id: v.pipe(v.string(), v.description('The content ID of the ancestor.')),
                }),
              ),
            ),
            v.description(
              'The new ancestor (i.e. parent page) for the content. If you have\nspecified an ancestor, you must also specify a `space` property\nin the request body for the space that the ancestor is in.\n\nNote, if you specify more than one ancestor, the last ID in the array\nwill be selected as the parent page for the content.',
            ),
          ),
        ),
      }),
    )
    .output(ContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentSearch: t.procedure
    .input(
      v.object({
        cql: v.string(),
        cqlcontext: v.optional(v.string()),
        expand: v.optional(v.array(v.string())),
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          25,
        ),
      }),
    )
    .output(ContentArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdPageTree: t.procedure
    .input(v.object({ id: v.string() }))
    .output(LongTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentPageIdMovePositionTargetId: t.procedure
    .input(
      v.object({
        pageId: v.string(),
        position: v.picklist(['before', 'after', 'append']),
        targetId: v.string(),
      }),
    )
    .output(v.partial(v.object({ pageId: ContentIdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentIdChildAttachment: t.procedure
    .input(
      v.object({ id: v.string(), status: v.optional(v.picklist(['current', 'draft']), 'current') }),
    )
    .output(ContentArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdChildAttachment: t.procedure
    .input(
      v.object({ id: v.string(), status: v.optional(v.picklist(['current', 'draft']), 'current') }),
    )
    .output(ContentArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentIdChildAttachmentAttachmentId: t.procedure
    .input(
      v.object({
        id: v.string(),
        attachmentId: v.string(),
        type: v.pipe(v.string(), v.description('Set this to "attachment"')),
        status: v.optional(v.string()),
        title: v.optional(v.string()),
        container: v.optional(ContainerSchema),
        metadata: v.optional(v.partial(v.object({ mediaType: v.string() }))),
        extensions: v.optional(v.object({})),
        version: VersionSchema,
      }),
    )
    .output(ContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdChildAttachmentAttachmentIdData: t.procedure
    .input(v.object({ id: v.string(), attachmentId: v.string() }))
    .output(ContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdChildAttachmentAttachmentIdDownload: t.procedure
    .input(
      v.object({
        id: v.string(),
        attachmentId: v.string(),
        version: v.optional(v.pipe(v.number(), v.integer())),
        status: v.optional(v.array(v.string())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdDescendant: t.procedure
    .input(
      v.object({
        id: v.string(),
        expand: v.optional(v.array(v.picklist(['attachment', 'comment', 'page']))),
      }),
    )
    .output(ContentChildrenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdDescendantType: t.procedure
    .input(
      v.object({
        id: v.string(),
        type: v.picklist(['page', 'comment', 'attachment']),
        depth: v.optional(
          v.picklist(['all', 'root', '<any positive integer argument in the range of 1 and 100>']),
          'all',
        ),
        expand: v.optional(v.array(v.string())),
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          0,
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          25,
        ),
      }),
    )
    .output(ContentArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdHistoryVersionMacroIdMacroId: t.procedure
    .input(
      v.object({
        id: v.string(),
        version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        macroId: v.string(),
      }),
    )
    .output(MacroInstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertTo: t.procedure
    .input(
      v.object({
        id: v.string(),
        version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        macroId: v.string(),
        to: v.string(),
        expand: v.optional(v.array(v.string())),
        spaceKeyContext: v.optional(v.string()),
        embeddedContentRender: v.optional(v.picklist(['current', 'version-at-save']), 'current'),
      }),
    )
    .output(ContentBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncTo: t.procedure
    .input(
      v.object({
        id: v.string(),
        version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        macroId: v.string(),
        to: v.picklist(['export_view', 'view', 'styled_view']),
        expand: v.optional(v.array(v.string())),
        allowCache: v.optional(v.boolean(), false),
        spaceKeyContext: v.optional(v.string()),
        embeddedContentRender: v.optional(v.picklist(['current', 'version-at-save']), 'current'),
      }),
    )
    .output(AsyncIdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdLabel: t.procedure
    .input(v.object({ id: v.string(), body: v.union([LabelCreateArraySchema, LabelCreateSchema]) }))
    .output(LabelArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdLabel: t.procedure
    .input(v.object({ id: v.string(), name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdLabelLabel: t.procedure
    .input(v.object({ id: v.string(), label: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdNotificationChildCreated: t.procedure
    .input(
      v.object({
        id: v.string(),
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          0,
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          200,
        ),
      }),
    )
    .output(WatchArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdNotificationCreated: t.procedure
    .input(
      v.object({
        id: v.string(),
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          0,
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          200,
        ),
      }),
    )
    .output(SpaceWatchArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdPagehierarchyCopy: t.procedure
    .input(
      v.object({
        id: v.string(),
        copyAttachments: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to `true`, attachments are copied to the destination page.'),
        ),
        copyPermissions: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to `true`, page permissions are copied to the destination page.'),
        ),
        copyProperties: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to `true`, content properties are copied to the destination page.'),
        ),
        copyLabels: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to `true`, labels are copied to the destination page.'),
        ),
        copyCustomContents: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to `true`, custom contents are copied to the destination page.'),
        ),
        copyDescendants: v.pipe(
          v.optional(v.boolean(), true),
          v.description('If set to `true`, descendants are copied to the destination page.'),
        ),
        destinationPageId: ContentIdSchema,
        titleOptions: v.optional(CopyPageHierarchyTitleOptionsSchema),
      }),
    )
    .output(LongTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdCopy: t.procedure
    .input(
      v.object({
        id: v.string(),
        expand: v.optional(v.array(v.string())),
        copyAttachments: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to `true`, attachments are copied to the destination page.'),
        ),
        copyPermissions: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to `true`, page permissions are copied to the destination page.'),
        ),
        copyProperties: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to `true`, content properties are copied to the destination page.'),
        ),
        copyLabels: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to `true`, labels are copied to the destination page.'),
        ),
        copyCustomContents: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to `true`, custom contents are copied to the destination page.'),
        ),
        destination: CopyPageRequestDestinationSchema,
        pageTitle: v.optional(
          v.pipe(
            v.string(),
            v.description('If defined, this will replace the title of the destination page.'),
          ),
        ),
        body: v.optional(
          v.pipe(
            v.partial(
              v.object({ storage: ContentBodyCreateSchema, editor2: ContentBodyCreateSchema }),
            ),
            v.description('If defined, this will replace the body of the destination page.'),
          ),
        ),
      }),
    )
    .output(ContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdPermissionCheck: t.procedure
    .input(
      v.object({
        id: v.string(),
        subject: PermissionSubjectWithGroupIdSchema,
        operation: v.pipe(
          v.picklist(['read', 'update', 'delete']),
          v.description('The content permission operation to check.'),
        ),
      }),
    )
    .output(PermissionCheckResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdRestriction: t.procedure
    .input(
      v.object({
        id: v.string(),
        expand: v.optional(
          v.array(
            v.picklist([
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
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          0,
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          100,
        ),
      }),
    )
    .output(ContentRestrictionArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentIdRestriction: t.procedure
    .input(
      v.object({
        id: v.string(),
        expand: v.optional(
          v.array(
            v.picklist([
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
    )
    .output(ContentRestrictionArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdRestriction: t.procedure
    .input(
      v.object({
        id: v.string(),
        expand: v.optional(
          v.array(
            v.picklist([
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
    )
    .output(ContentRestrictionArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdRestriction: t.procedure
    .input(
      v.object({
        id: v.string(),
        expand: v.optional(
          v.array(
            v.picklist([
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
    )
    .output(ContentRestrictionArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdRestrictionByOperation: t.procedure
    .input(
      v.object({
        id: v.string(),
        expand: v.optional(
          v.array(v.picklist(['restrictions.user', 'restrictions.group', 'content'])),
        ),
      }),
    )
    .output(
      v.record(
        v.string(),
        v.partial(
          v.object({ operationType: ContentRestrictionSchema, _links: GenericLinksSchema }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdRestrictionByOperationOperationKey: t.procedure
    .input(
      v.object({
        id: v.string(),
        operationKey: v.picklist(['read', 'update']),
        expand: v.optional(
          v.array(v.picklist(['restrictions.user', 'restrictions.group', 'content'])),
        ),
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          0,
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          100,
        ),
      }),
    )
    .output(ContentRestrictionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupId: t.procedure
    .input(
      v.object({
        id: v.string(),
        operationKey: v.picklist(['read', 'update']),
        groupId: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupId: t.procedure
    .input(
      v.object({
        id: v.string(),
        operationKey: v.picklist(['read', 'update']),
        groupId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupId: t.procedure
    .input(
      v.object({
        id: v.string(),
        operationKey: v.picklist(['read', 'update']),
        groupId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdRestrictionByOperationOperationKeyUser: t.procedure
    .input(
      v.object({
        id: v.string(),
        operationKey: v.string(),
        key: v.optional(v.string()),
        username: v.optional(v.string()),
        accountId: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentIdRestrictionByOperationOperationKeyUser: t.procedure
    .input(
      v.object({
        id: v.string(),
        operationKey: v.string(),
        key: v.optional(v.string()),
        username: v.optional(v.string()),
        accountId: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdRestrictionByOperationOperationKeyUser: t.procedure
    .input(
      v.object({
        id: v.string(),
        operationKey: v.picklist(['read', 'update']),
        key: v.optional(v.string()),
        username: v.optional(v.string()),
        accountId: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdState: t.procedure
    .input(
      v.object({
        id: v.string(),
        status: v.optional(v.picklist(['current', 'draft', 'archived']), 'current'),
      }),
    )
    .output(ContentStateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentIdState: t.procedure
    .input(
      v.object({
        id: v.string(),
        status: v.picklist(['current', 'draft']),
        name: v.optional(
          v.pipe(v.string(), v.description('Name of content state. Maximum 20 characters.')),
        ),
        color: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Color of state. Must be in 6 digit hex form (#FFFFFF). The default colors offered in the UI are:\n #ff7452 (red),\n #2684ff (blue),\n #ffc400 (yellow),\n #57d9a3 (green), and\n #8777d9 (purple)',
            ),
          ),
        ),
      }),
    )
    .output(ContentStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdState: t.procedure
    .input(v.object({ id: v.string(), status: v.optional(v.picklist(['current', 'draft'])) }))
    .output(ContentStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdStateAvailable: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AvailableContentStatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdVersion: t.procedure
    .input(
      v.object({
        id: v.string(),
        expand: v.optional(v.array(v.string())),
        operationKey: v.pipe(v.literal('restore'), v.description("Set to 'restore'.")),
        params: v.object({
          versionNumber: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The version number to be restored.'),
          ),
          message: v.pipe(v.string(), v.description('Description for the version.')),
          restoreTitle: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If true, the content title will be the same as the title from the version restored. Defaults to `false`.',
            ),
          ),
        }),
      }),
    )
    .output(VersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdVersionVersionNumber: t.procedure
    .input(
      v.object({
        id: v.string(),
        versionNumber: v.pipe(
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
  getWikiRestApiContentStates: t.procedure.output(v.array(ContentStateSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWikiRestApiContentbodyConvertAsyncTo: t.procedure
    .input(
      v.object({
        to: v.literal('export_view'),
        expand: v.optional(v.array(v.string())),
        spaceKeyContext: v.optional(v.string()),
        contentIdContext: v.optional(v.string()),
        allowCache: v.optional(v.boolean(), false),
        embeddedContentRender: v.optional(v.picklist(['current', 'version-at-save']), 'current'),
        value: v.pipe(v.string(), v.description('The body of the content in the relevant format.')),
        representation: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            "The content format type. Set the value of this property to\nthe name of the format being used, e.g. 'storage'.",
          ),
        ),
      }),
    )
    .output(AsyncIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentbodyConvertAsyncId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AsyncContentBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentbodyConvertAsyncBulkTasks: t.procedure
    .input(v.object({ ids: v.array(v.string()) }))
    .output(AsyncContentBodyArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentbodyConvertAsyncBulkTasks: t.procedure
    .input(BulkContentBodyConversionInputSchema)
    .output(AsyncIdArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiLabel: t.procedure
    .input(
      v.object({
        name: v.string(),
        type: v.optional(v.picklist(['page', 'blogpost', 'attachment', 'page_template'])),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          200,
        ),
      }),
    )
    .output(LabelDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiGroup: t.procedure
    .input(
      v.object({
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          0,
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          200,
        ),
        accessType: v.optional(v.picklist(['user', 'admin', 'site-admin'])),
      }),
    )
    .output(GroupArrayWithLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiGroup: t.procedure
    .input(GroupNameSchema)
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiGroupById: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiGroupById: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWikiRestApiGroupPicker: t.procedure
    .input(
      v.object({
        query: v.string(),
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          0,
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          200,
        ),
        shouldReturnTotalSize: v.optional(v.boolean(), false),
      }),
    )
    .output(GroupArrayWithLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiGroupGroupIdMembersByGroupId: t.procedure
    .input(
      v.object({
        groupId: v.string(),
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          0,
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          200,
        ),
        shouldReturnTotalSize: v.optional(v.boolean(), false),
        expand: v.optional(
          v.array(v.picklist(['operations', 'personalSpace', 'isExternalCollaborator'])),
        ),
      }),
    )
    .output(UserArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiGroupUserByGroupId: t.procedure
    .input(v.object({ groupId: v.string(), accountId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiGroupUserByGroupId: t.procedure
    .input(
      v.object({
        groupId: v.string(),
        accountId: v.string(),
        key: v.optional(v.string()),
        username: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiLongtask: t.procedure
    .input(
      v.object({
        key: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          0,
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          100,
        ),
      }),
    )
    .output(LongTaskStatusArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiLongtaskId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(LongTaskStatusWithLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetType: t.procedure
    .input(
      v.object({
        relationName: v.string(),
        sourceType: v.picklist(['user', 'content', 'space']),
        sourceKey: v.string(),
        targetType: v.picklist(['user', 'content', 'space']),
        sourceStatus: v.optional(v.string()),
        targetStatus: v.optional(v.string()),
        sourceVersion: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        targetVersion: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        expand: v.optional(v.array(v.picklist(['relationData', 'source', 'target']))),
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          0,
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          25,
        ),
      }),
    )
    .output(RelationArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKey: t.procedure
    .input(
      v.object({
        relationName: v.string(),
        sourceType: v.picklist(['user', 'content', 'space']),
        sourceKey: v.string(),
        targetType: v.picklist(['user', 'content', 'space']),
        targetKey: v.string(),
        sourceStatus: v.optional(v.string()),
        targetStatus: v.optional(v.string()),
        sourceVersion: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        targetVersion: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        expand: v.optional(v.array(v.picklist(['relationData', 'source', 'target']))),
      }),
    )
    .output(RelationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKey: t.procedure
    .input(
      v.object({
        relationName: v.string(),
        sourceType: v.picklist(['user', 'content', 'space']),
        sourceKey: v.string(),
        targetType: v.picklist(['user', 'content', 'space']),
        targetKey: v.string(),
        sourceStatus: v.optional(v.string()),
        targetStatus: v.optional(v.string()),
        sourceVersion: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        targetVersion: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(RelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKey: t.procedure
    .input(
      v.object({
        relationName: v.string(),
        sourceType: v.picklist(['user', 'content', 'space']),
        sourceKey: v.string(),
        targetType: v.picklist(['user', 'content', 'space']),
        targetKey: v.string(),
        sourceStatus: v.optional(v.string()),
        targetStatus: v.optional(v.string()),
        sourceVersion: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        targetVersion: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceType: t.procedure
    .input(
      v.object({
        relationName: v.string(),
        sourceType: v.picklist(['user', 'content', 'space']),
        targetType: v.picklist(['user', 'content', 'space']),
        targetKey: v.string(),
        sourceStatus: v.optional(v.string()),
        targetStatus: v.optional(v.string()),
        sourceVersion: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        targetVersion: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        expand: v.optional(v.array(v.picklist(['relationData', 'source', 'target']))),
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          0,
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          25,
        ),
      }),
    )
    .output(RelationArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSearch: t.procedure
    .input(
      v.object({
        cql: v.string(),
        cqlcontext: v.optional(v.string()),
        cursor: v.optional(v.string()),
        next: v.optional(v.boolean(), false),
        prev: v.optional(v.boolean(), false),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          25,
        ),
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          0,
        ),
        includeArchivedSpaces: v.optional(v.boolean(), false),
        excludeCurrentSpaces: v.optional(v.boolean(), false),
        excerpt: v.optional(
          v.picklist(['highlight', 'indexed', 'none', 'highlight_unescaped', 'indexed_unescaped']),
          'highlight',
        ),
        sitePermissionTypeFilter: v.optional(
          v.picklist(['all', 'externalCollaborator', 'none']),
          'none',
        ),
        _: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        expand: v.optional(v.array(v.string())),
      }),
    )
    .output(SearchPageResponseSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSearchUser: t.procedure
    .input(
      v.object({
        cql: v.string(),
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          0,
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          25,
        ),
        expand: v.optional(v.array(v.string())),
        sitePermissionTypeFilter: v.optional(
          v.picklist(['all', 'externalCollaborator', 'none']),
          'none',
        ),
      }),
    )
    .output(SearchPageResponseSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSettingsLookandfeel: t.procedure
    .input(v.partial(v.object({ spaceKey: v.string() })))
    .output(LookAndFeelSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiSettingsLookandfeel: t.procedure
    .input(LookAndFeelSelectionSchema)
    .output(LookAndFeelSelectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiSettingsLookandfeelCustom: t.procedure
    .input(
      v.object({
        spaceKey: v.optional(v.string()),
        headings: v.object({ color: v.string() }),
        links: v.object({ color: v.string() }),
        menus: MenusLookAndFeelSchema,
        header: HeaderLookAndFeelSchema,
        horizontalHeader: v.optional(HorizontalHeaderLookAndFeelSchema),
        content: ContentLookAndFeelSchema,
        bordersAndDividers: v.object({ color: v.string() }),
        spaceReference: v.optional(v.nullable(v.object({}))),
      }),
    )
    .output(LookAndFeelWithLinksSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiSettingsLookandfeelCustom: t.procedure
    .input(v.partial(v.object({ spaceKey: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSettingsSystemInfo: t.procedure.output(SystemInfoEntitySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWikiRestApiSettingsTheme: t.procedure
    .input(
      v.object({
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          0,
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          100,
        ),
      }),
    )
    .output(ThemeArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSettingsThemeSelected: t.procedure.output(ThemeSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWikiRestApiSettingsThemeThemeKey: t.procedure
    .input(v.object({ themeKey: v.string() }))
    .output(ThemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiSpace: t.procedure
    .input(SpaceCreateSchema)
    .output(SpaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiSpacePrivate: t.procedure
    .input(SpaceCreateSchema)
    .output(SpaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiSpaceSpaceKey: t.procedure
    .input(
      v.object({
        spaceKey: v.string(),
        name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(200))),
            v.description('The updated name of the space.'),
          ),
        ),
        description: v.optional(SpaceDescriptionCreateSchema),
        homepage: v.optional(
          v.pipe(v.nullable(v.object({})), v.description('The updated homepage for this space')),
        ),
        type: v.optional(v.pipe(v.string(), v.description('The updated type for this space.'))),
        status: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The updated status for this space.')),
        ),
      }),
    )
    .output(SpaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiSpaceSpaceKey: t.procedure
    .input(v.object({ spaceKey: v.string() }))
    .output(LongTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiSpaceSpaceKeyPermission: t.procedure
    .input(
      v.object({
        spaceKey: v.string(),
        subject: PermissionSubjectSchema,
        operation: v.object({
          key: v.picklist([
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
          target: v.pipe(
            v.picklist(['page', 'blogpost', 'comment', 'attachment', 'space']),
            v.description('The space or content type that the operation applies to.'),
          ),
        }),
        _links: v.optional(GenericLinksSchema),
      }),
    )
    .output(SpacePermissionV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiSpaceSpaceKeyPermissionCustomContent: t.procedure
    .input(
      v.object({
        spaceKey: v.string(),
        subject: PermissionSubjectSchema,
        operations: v.array(
          v.object({
            key: v.pipe(
              v.picklist(['read', 'create', 'delete']),
              v.description('The operation type'),
            ),
            target: v.pipe(v.string(), v.description('The custom content type')),
            access: v.pipe(v.boolean(), v.description('Grant or restrict access')),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiSpaceSpaceKeyPermissionId: t.procedure
    .input(v.object({ spaceKey: v.string(), id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeySettings: t.procedure
    .input(v.object({ spaceKey: v.string() }))
    .output(SpaceSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiSpaceSpaceKeySettings: t.procedure
    .input(
      v.object({
        spaceKey: v.string(),
        routeOverrideEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Defines whether an override for the space home should be used. This is\nused in conjunction with a space theme provided by an app. For\nexample, if this property is set to true, a theme can display a page\nother than the space homepage when users visit the root URL for a\nspace. This property allows apps to provide content-only theming\nwithout overriding the space home.',
            ),
          ),
        ),
        contentMode: v.optional(
          v.pipe(
            v.nullable(v.picklist(['standard', 'compact'])),
            v.description(
              'The content rendering mode for the space. Controls spacing and typography\nin the editor and renderer. Valid values are "standard" and "compact".\nWhen set to "compact", content is rendered more densely with smaller\nspacing and typography.',
            ),
          ),
        ),
      }),
    )
    .output(SpaceSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeyState: t.procedure
    .input(v.object({ spaceKey: v.string() }))
    .output(
      v.pipe(
        v.array(ContentStateSchema),
        v.description('Space suggested content states that users can choose from'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeyStateSettings: t.procedure
    .input(v.object({ spaceKey: v.string() }))
    .output(ContentStateSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeyStateContent: t.procedure
    .input(
      v.object({
        spaceKey: v.string(),
        'state-id': v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        expand: v.optional(v.array(v.string())),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(100),
          ),
          25,
        ),
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
        ),
      }),
    )
    .output(ContentArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeyTheme: t.procedure
    .input(v.object({ spaceKey: v.string() }))
    .output(ThemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiSpaceSpaceKeyTheme: t.procedure
    .input(
      v.object({
        spaceKey: v.string(),
        themeKey: v.pipe(
          v.string(),
          v.description('The key of the theme to be set as the space theme.'),
        ),
      }),
    )
    .output(ThemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiSpaceSpaceKeyTheme: t.procedure
    .input(v.object({ spaceKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeyWatch: t.procedure
    .input(
      v.object({
        spaceKey: v.string(),
        start: v.optional(v.string()),
        limit: v.optional(v.string()),
      }),
    )
    .output(SpaceWatchArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeyLabel: t.procedure
    .input(
      v.object({
        spaceKey: v.string(),
        prefix: v.optional(v.picklist(['global', 'my', 'team'])),
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          0,
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          200,
        ),
      }),
    )
    .output(LabelArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiSpaceSpaceKeyLabel: t.procedure
    .input(v.object({ spaceKey: v.string(), body: v.array(LabelCreateSchema) }))
    .output(LabelArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiSpaceSpaceKeyLabel: t.procedure
    .input(v.object({ spaceKey: v.string(), name: v.string(), prefix: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiTemplate: t.procedure
    .input(ContentTemplateUpdateSchema)
    .output(ContentTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiTemplate: t.procedure
    .input(ContentTemplateCreateSchema)
    .output(ContentTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiTemplateBlueprint: t.procedure
    .input(
      v.object({
        spaceKey: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          0,
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          25,
        ),
        expand: v.optional(v.array(v.picklist(['body', 'body.storage']))),
      }),
    )
    .output(BlueprintTemplateArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiTemplatePage: t.procedure
    .input(
      v.object({
        spaceKey: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          0,
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          25,
        ),
        expand: v.optional(v.array(v.picklist(['body', 'body.storage']))),
      }),
    )
    .output(ContentTemplateArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiTemplateContentTemplateId: t.procedure
    .input(
      v.object({
        contentTemplateId: v.string(),
        expand: v.optional(v.array(v.picklist(['body', 'body.storage']))),
      }),
    )
    .output(ContentTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiTemplateContentTemplateId: t.procedure
    .input(v.object({ contentTemplateId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUser: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        expand: v.optional(
          v.array(v.picklist(['operations', 'personalSpace', 'isExternalCollaborator'])),
        ),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserAnonymous: t.procedure
    .input(v.partial(v.object({ expand: v.array(v.literal('operations')) })))
    .output(UserAnonymousSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserCurrent: t.procedure
    .input(
      v.partial(
        v.object({
          expand: v.array(v.picklist(['operations', 'personalSpace', 'isExternalCollaborator'])),
        }),
      ),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserMemberof: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          0,
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          200,
        ),
      }),
    )
    .output(GroupArrayWithLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserBulk: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        expand: v.optional(
          v.array(v.picklist(['operations', 'personalSpace', 'isExternalCollaborator'])),
        ),
      }),
    )
    .output(BulkUserLookupArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserWatchContentContentId: t.procedure
    .input(
      v.object({
        contentId: v.string(),
        key: v.optional(v.string()),
        username: v.optional(v.string()),
        accountId: v.optional(v.string()),
      }),
    )
    .output(UserWatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiUserWatchContentContentId: t.procedure
    .input(
      v.object({
        contentId: v.string(),
        key: v.optional(v.string()),
        username: v.optional(v.string()),
        accountId: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiUserWatchContentContentId: t.procedure
    .input(
      v.object({
        contentId: v.string(),
        key: v.optional(v.string()),
        username: v.optional(v.string()),
        accountId: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserWatchLabelLabelName: t.procedure
    .input(
      v.object({
        labelName: v.string(),
        key: v.optional(v.string()),
        username: v.optional(v.string()),
        accountId: v.optional(v.string()),
      }),
    )
    .output(UserWatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiUserWatchLabelLabelName: t.procedure
    .input(
      v.object({
        labelName: v.string(),
        key: v.optional(v.string()),
        username: v.optional(v.string()),
        accountId: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiUserWatchLabelLabelName: t.procedure
    .input(
      v.object({
        labelName: v.string(),
        key: v.optional(v.string()),
        username: v.optional(v.string()),
        accountId: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserWatchSpaceSpaceKey: t.procedure
    .input(
      v.object({
        spaceKey: v.string(),
        key: v.optional(v.string()),
        username: v.optional(v.string()),
        accountId: v.optional(v.string()),
      }),
    )
    .output(UserWatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiUserWatchSpaceSpaceKey: t.procedure
    .input(
      v.object({
        spaceKey: v.string(),
        key: v.optional(v.string()),
        username: v.optional(v.string()),
        accountId: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiUserWatchSpaceSpaceKey: t.procedure
    .input(
      v.object({
        spaceKey: v.string(),
        key: v.optional(v.string()),
        username: v.optional(v.string()),
        accountId: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserEmail: t.procedure
    .input(v.object({ accountId: v.string() }))
    .output(AccountIdEmailRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserEmailBulk: t.procedure
    .input(v.object({ accountId: v.array(v.string()) }))
    .output(AccountIdEmailRecordArraySchema)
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
    .input(v.object({ moduleKey: v.array(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiAnalyticsContentContentIdViews: t.procedure
    .input(v.object({ contentId: v.string(), fromDate: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The content ID.')),
          count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The total number of views for the content.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiAnalyticsContentContentIdViewers: t.procedure
    .input(v.object({ contentId: v.string(), fromDate: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The content ID.')),
          count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The total number of distinct viewers for the content.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserUserIdProperty: t.procedure
    .input(
      v.object({
        userId: v.string(),
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          0,
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(25),
          ),
          5,
        ),
      }),
    )
    .output(UserPropertyKeyArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserUserIdPropertyKey: t.procedure
    .input(v.object({ userId: v.string(), key: v.pipe(v.string(), v.regex(/^[-_a-zA-Z0-9]+$/)) }))
    .output(UserPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiUserUserIdPropertyKey: t.procedure
    .input(
      v.object({
        userId: v.string(),
        key: v.pipe(v.string(), v.regex(/^[-_a-zA-Z0-9]+$/)),
        value: v.pipe(
          v.partial(v.looseObject({})),
          v.description('The value of the user property.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiUserUserIdPropertyKey: t.procedure
    .input(
      v.object({
        userId: v.string(),
        key: v.pipe(v.string(), v.regex(/^[-_a-zA-Z0-9]+$/)),
        value: v.pipe(
          v.partial(v.looseObject({})),
          v.description('The value of the user property.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiUserUserIdPropertyKey: t.procedure
    .input(v.object({ userId: v.string(), key: v.pipe(v.string(), v.regex(/^[-_a-zA-Z0-9]+$/)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
