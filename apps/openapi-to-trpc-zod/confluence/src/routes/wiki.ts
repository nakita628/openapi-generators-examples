import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        start: z.int32().min(0).default(0).exactOptional(),
        limit: z.int32().min(0).default(1000).exactOptional(),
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
      z.object({
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        format: z.enum(['csv', 'zip']).default('csv').exactOptional(),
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
      z.object({
        number: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(3n)
          .exactOptional(),
        units: z
          .enum([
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
          ])
          .default('MONTHS')
          .exactOptional(),
        searchString: z.string().exactOptional(),
        start: z.int32().min(0).default(0).exactOptional(),
        limit: z.int32().min(0).default(1000).exactOptional(),
      }),
    )
    .output(AuditRecordArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentArchive: t.procedure
    .input(
      z.object({
        pages: z
          .array(
            z.object({
              id: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'The `id` of the page to be archived.' }),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(LongTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentBlueprintInstanceDraftId: t.procedure
    .input(
      z.object({
        draftId: z.string(),
        status: z.string().default('draft').exactOptional(),
        expand: z.array(z.string()).exactOptional(),
        version: z
          .looseObject({
            number: z.int32().meta({ description: 'The version number. Set this to `1`.' }),
          })
          .meta({ description: 'The version for the new content.' }),
        title: z
          .string()
          .max(255)
          .meta({
            description:
              "The title of the content. If you don't want to change the title,\nset this to the current title of the draft.",
          }),
        type: z.literal('page').meta({ description: 'The type of content. Set this to `page`.' }),
        space: z
          .looseObject({ key: z.string().meta({ description: 'The key of the space' }) })
          .meta({ description: 'The space for the content.' })
          .exactOptional(),
        ancestors: z
          .array(
            z.object({ id: z.string().meta({ description: 'The content ID of the ancestor.' }) }),
          )
          .nullable()
          .meta({
            description:
              'The new ancestor (i.e. parent page) for the content. If you have\nspecified an ancestor, you must also specify a `space` property\nin the request body for the space that the ancestor is in.\n\nNote, if you specify more than one ancestor, the last ID in the array\nwill be selected as the parent page for the content.',
          })
          .exactOptional(),
      }),
    )
    .output(ContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentBlueprintInstanceDraftId: t.procedure
    .input(
      z.object({
        draftId: z.string(),
        status: z.string().default('draft').exactOptional(),
        expand: z.array(z.string()).exactOptional(),
        version: z
          .looseObject({
            number: z.int32().meta({ description: 'The version number. Set this to `1`.' }),
          })
          .meta({ description: 'The version for the new content.' }),
        title: z
          .string()
          .max(255)
          .meta({
            description:
              "The title of the content. If you don't want to change the title,\nset this to the current title of the draft.",
          }),
        type: z.literal('page').meta({ description: 'The type of content. Set this to `page`.' }),
        space: z
          .looseObject({ key: z.string().meta({ description: 'The key of the space' }) })
          .meta({ description: 'The space for the content.' })
          .exactOptional(),
        ancestors: z
          .array(
            z.object({ id: z.string().meta({ description: 'The content ID of the ancestor.' }) }),
          )
          .nullable()
          .meta({
            description:
              'The new ancestor (i.e. parent page) for the content. If you have\nspecified an ancestor, you must also specify a `space` property\nin the request body for the space that the ancestor is in.\n\nNote, if you specify more than one ancestor, the last ID in the array\nwill be selected as the parent page for the content.',
          })
          .exactOptional(),
      }),
    )
    .output(ContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentSearch: t.procedure
    .input(
      z.object({
        cql: z.string(),
        cqlcontext: z.string().exactOptional(),
        expand: z.array(z.string()).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z.int32().min(0).default(25).exactOptional(),
      }),
    )
    .output(ContentArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdPageTree: t.procedure
    .input(z.object({ id: z.string() }))
    .output(LongTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentPageIdMovePositionTargetId: t.procedure
    .input(
      z.object({
        pageId: z.string(),
        position: z.enum(['before', 'after', 'append']),
        targetId: z.string(),
      }),
    )
    .output(z.object({ pageId: ContentIdSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentIdChildAttachment: t.procedure
    .input(
      z.object({
        id: z.string(),
        status: z.enum(['current', 'draft']).default('current').exactOptional(),
      }),
    )
    .output(ContentArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdChildAttachment: t.procedure
    .input(
      z.object({
        id: z.string(),
        status: z.enum(['current', 'draft']).default('current').exactOptional(),
      }),
    )
    .output(ContentArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentIdChildAttachmentAttachmentId: t.procedure
    .input(
      z.object({
        id: z.string(),
        attachmentId: z.string(),
        type: z.string().meta({ description: 'Set this to "attachment"' }),
        status: z.string().exactOptional(),
        title: z.string().exactOptional(),
        container: ContainerSchema.exactOptional(),
        metadata: z.object({ mediaType: z.string().exactOptional() }).exactOptional(),
        extensions: z.object({}).exactOptional(),
        version: VersionSchema,
      }),
    )
    .output(ContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdChildAttachmentAttachmentIdData: t.procedure
    .input(z.object({ id: z.string(), attachmentId: z.string() }))
    .output(ContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdChildAttachmentAttachmentIdDownload: t.procedure
    .input(
      z.object({
        id: z.string(),
        attachmentId: z.string(),
        version: z.int().exactOptional(),
        status: z.array(z.string()).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdDescendant: t.procedure
    .input(
      z.object({
        id: z.string(),
        expand: z.array(z.enum(['attachment', 'comment', 'page'])).exactOptional(),
      }),
    )
    .output(ContentChildrenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdDescendantType: t.procedure
    .input(
      z.object({
        id: z.string(),
        type: z.enum(['page', 'comment', 'attachment']),
        depth: z
          .enum(['all', 'root', '<any positive integer argument in the range of 1 and 100>'])
          .default('all')
          .exactOptional(),
        expand: z.array(z.string()).exactOptional(),
        start: z.int32().min(0).default(0).exactOptional(),
        limit: z.int32().min(0).default(25).exactOptional(),
      }),
    )
    .output(ContentArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdHistoryVersionMacroIdMacroId: t.procedure
    .input(z.object({ id: z.string(), version: z.int32(), macroId: z.string() }))
    .output(MacroInstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertTo: t.procedure
    .input(
      z.object({
        id: z.string(),
        version: z.int32(),
        macroId: z.string(),
        to: z.string(),
        expand: z.array(z.string()).exactOptional(),
        spaceKeyContext: z.string().exactOptional(),
        embeddedContentRender: z
          .enum(['current', 'version-at-save'])
          .default('current')
          .exactOptional(),
      }),
    )
    .output(ContentBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncTo: t.procedure
    .input(
      z.object({
        id: z.string(),
        version: z.int32(),
        macroId: z.string(),
        to: z.enum(['export_view', 'view', 'styled_view']),
        expand: z.array(z.string()).exactOptional(),
        allowCache: z.boolean().default(false).exactOptional(),
        spaceKeyContext: z.string().exactOptional(),
        embeddedContentRender: z
          .enum(['current', 'version-at-save'])
          .default('current')
          .exactOptional(),
      }),
    )
    .output(AsyncIdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdLabel: t.procedure
    .input(z.object({ id: z.string(), body: z.xor([LabelCreateArraySchema, LabelCreateSchema]) }))
    .output(LabelArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdLabel: t.procedure
    .input(z.object({ id: z.string(), name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdLabelLabel: t.procedure
    .input(z.object({ id: z.string(), label: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdNotificationChildCreated: t.procedure
    .input(
      z.object({
        id: z.string(),
        start: z.int32().min(0).default(0).exactOptional(),
        limit: z.int32().min(0).default(200).exactOptional(),
      }),
    )
    .output(WatchArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdNotificationCreated: t.procedure
    .input(
      z.object({
        id: z.string(),
        start: z.int32().min(0).default(0).exactOptional(),
        limit: z.int32().min(0).default(200).exactOptional(),
      }),
    )
    .output(SpaceWatchArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdPagehierarchyCopy: t.procedure
    .input(
      z.object({
        id: z.string(),
        copyAttachments: z
          .boolean()
          .default(false)
          .meta({
            description: 'If set to `true`, attachments are copied to the destination page.',
          })
          .exactOptional(),
        copyPermissions: z
          .boolean()
          .default(false)
          .meta({
            description: 'If set to `true`, page permissions are copied to the destination page.',
          })
          .exactOptional(),
        copyProperties: z
          .boolean()
          .default(false)
          .meta({
            description: 'If set to `true`, content properties are copied to the destination page.',
          })
          .exactOptional(),
        copyLabels: z
          .boolean()
          .default(false)
          .meta({ description: 'If set to `true`, labels are copied to the destination page.' })
          .exactOptional(),
        copyCustomContents: z
          .boolean()
          .default(false)
          .meta({
            description: 'If set to `true`, custom contents are copied to the destination page.',
          })
          .exactOptional(),
        copyDescendants: z
          .boolean()
          .default(true)
          .meta({
            description: 'If set to `true`, descendants are copied to the destination page.',
          })
          .exactOptional(),
        destinationPageId: ContentIdSchema,
        titleOptions: CopyPageHierarchyTitleOptionsSchema.exactOptional(),
      }),
    )
    .output(LongTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdCopy: t.procedure
    .input(
      z.object({
        id: z.string(),
        expand: z.array(z.string()).exactOptional(),
        copyAttachments: z
          .boolean()
          .default(false)
          .meta({
            description: 'If set to `true`, attachments are copied to the destination page.',
          })
          .exactOptional(),
        copyPermissions: z
          .boolean()
          .default(false)
          .meta({
            description: 'If set to `true`, page permissions are copied to the destination page.',
          })
          .exactOptional(),
        copyProperties: z
          .boolean()
          .default(false)
          .meta({
            description: 'If set to `true`, content properties are copied to the destination page.',
          })
          .exactOptional(),
        copyLabels: z
          .boolean()
          .default(false)
          .meta({ description: 'If set to `true`, labels are copied to the destination page.' })
          .exactOptional(),
        copyCustomContents: z
          .boolean()
          .default(false)
          .meta({
            description: 'If set to `true`, custom contents are copied to the destination page.',
          })
          .exactOptional(),
        destination: CopyPageRequestDestinationSchema,
        pageTitle: z
          .string()
          .meta({ description: 'If defined, this will replace the title of the destination page.' })
          .exactOptional(),
        body: z
          .object({
            storage: ContentBodyCreateSchema.exactOptional(),
            editor2: ContentBodyCreateSchema.exactOptional(),
          })
          .meta({ description: 'If defined, this will replace the body of the destination page.' })
          .exactOptional(),
      }),
    )
    .output(ContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdPermissionCheck: t.procedure
    .input(
      z.object({
        id: z.string(),
        subject: PermissionSubjectWithGroupIdSchema,
        operation: z
          .enum(['read', 'update', 'delete'])
          .meta({ description: 'The content permission operation to check.' }),
      }),
    )
    .output(PermissionCheckResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdRestriction: t.procedure
    .input(
      z.object({
        id: z.string(),
        expand: z
          .array(
            z.enum([
              'restrictions.user',
              'read.restrictions.user',
              'update.restrictions.user',
              'restrictions.group',
              'read.restrictions.group',
              'update.restrictions.group',
              'content',
            ]),
          )
          .exactOptional(),
        start: z.int32().min(0).default(0).exactOptional(),
        limit: z.int32().min(0).default(100).exactOptional(),
      }),
    )
    .output(ContentRestrictionArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentIdRestriction: t.procedure
    .input(
      z.object({
        id: z.string(),
        expand: z
          .array(
            z.enum([
              'restrictions.user',
              'read.restrictions.user',
              'update.restrictions.user',
              'restrictions.group',
              'read.restrictions.group',
              'update.restrictions.group',
              'content',
            ]),
          )
          .exactOptional(),
        body: ContentRestrictionAddOrUpdateArraySchema,
      }),
    )
    .output(ContentRestrictionArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdRestriction: t.procedure
    .input(
      z.object({
        id: z.string(),
        expand: z
          .array(
            z.enum([
              'restrictions.user',
              'read.restrictions.user',
              'update.restrictions.user',
              'restrictions.group',
              'read.restrictions.group',
              'update.restrictions.group',
              'content',
            ]),
          )
          .exactOptional(),
        body: ContentRestrictionAddOrUpdateArraySchema,
      }),
    )
    .output(ContentRestrictionArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdRestriction: t.procedure
    .input(
      z.object({
        id: z.string(),
        expand: z
          .array(
            z.enum([
              'restrictions.user',
              'read.restrictions.user',
              'update.restrictions.user',
              'restrictions.group',
              'read.restrictions.group',
              'update.restrictions.group',
              'content',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(ContentRestrictionArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdRestrictionByOperation: t.procedure
    .input(
      z.object({
        id: z.string(),
        expand: z
          .array(z.enum(['restrictions.user', 'restrictions.group', 'content']))
          .exactOptional(),
      }),
    )
    .output(
      z.record(
        z.string(),
        z.object({
          operationType: ContentRestrictionSchema.exactOptional(),
          _links: GenericLinksSchema.exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdRestrictionByOperationOperationKey: t.procedure
    .input(
      z.object({
        id: z.string(),
        operationKey: z.enum(['read', 'update']),
        expand: z
          .array(z.enum(['restrictions.user', 'restrictions.group', 'content']))
          .exactOptional(),
        start: z.int32().min(0).default(0).exactOptional(),
        limit: z.int32().min(0).default(100).exactOptional(),
      }),
    )
    .output(ContentRestrictionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupId: t.procedure
    .input(
      z.object({ id: z.string(), operationKey: z.enum(['read', 'update']), groupId: z.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupId: t.procedure
    .input(
      z.object({ id: z.string(), operationKey: z.enum(['read', 'update']), groupId: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupId: t.procedure
    .input(
      z.object({ id: z.string(), operationKey: z.enum(['read', 'update']), groupId: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdRestrictionByOperationOperationKeyUser: t.procedure
    .input(
      z.object({
        id: z.string(),
        operationKey: z.string(),
        key: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentIdRestrictionByOperationOperationKeyUser: t.procedure
    .input(
      z.object({
        id: z.string(),
        operationKey: z.string(),
        key: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdRestrictionByOperationOperationKeyUser: t.procedure
    .input(
      z.object({
        id: z.string(),
        operationKey: z.enum(['read', 'update']),
        key: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdState: t.procedure
    .input(
      z.object({
        id: z.string(),
        status: z.enum(['current', 'draft', 'archived']).default('current').exactOptional(),
      }),
    )
    .output(ContentStateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentIdState: t.procedure
    .input(
      z.object({
        id: z.string(),
        status: z.enum(['current', 'draft']),
        name: z
          .string()
          .meta({ description: 'Name of content state. Maximum 20 characters.' })
          .exactOptional(),
        color: z
          .string()
          .meta({
            description:
              'Color of state. Must be in 6 digit hex form (#FFFFFF). The default colors offered in the UI are:\n #ff7452 (red),\n #2684ff (blue),\n #ffc400 (yellow),\n #57d9a3 (green), and\n #8777d9 (purple)',
          })
          .exactOptional(),
      }),
    )
    .output(ContentStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdState: t.procedure
    .input(z.object({ id: z.string(), status: z.enum(['current', 'draft']).exactOptional() }))
    .output(ContentStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdStateAvailable: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AvailableContentStatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdVersion: t.procedure
    .input(
      z.object({
        id: z.string(),
        expand: z.array(z.string()).exactOptional(),
        operationKey: z.literal('restore').meta({ description: "Set to 'restore'." }),
        params: z.object({
          versionNumber: z.int32().meta({ description: 'The version number to be restored.' }),
          message: z.string().meta({ description: 'Description for the version.' }),
          restoreTitle: z
            .boolean()
            .default(false)
            .meta({
              description:
                'If true, the content title will be the same as the title from the version restored. Defaults to `false`.',
            })
            .exactOptional(),
        }),
      }),
    )
    .output(VersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdVersionVersionNumber: t.procedure
    .input(z.object({ id: z.string(), versionNumber: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentStates: t.procedure.output(z.array(ContentStateSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWikiRestApiContentbodyConvertAsyncTo: t.procedure
    .input(
      z.object({
        to: z.literal('export_view'),
        expand: z.array(z.string()).exactOptional(),
        spaceKeyContext: z.string().exactOptional(),
        contentIdContext: z.string().exactOptional(),
        allowCache: z.boolean().default(false).exactOptional(),
        embeddedContentRender: z
          .enum(['current', 'version-at-save'])
          .default('current')
          .exactOptional(),
        value: z.string().meta({ description: 'The body of the content in the relevant format.' }),
        representation: z
          .enum([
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
          ])
          .meta({
            description:
              "The content format type. Set the value of this property to\nthe name of the format being used, e.g. 'storage'.",
          }),
      }),
    )
    .output(AsyncIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentbodyConvertAsyncId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AsyncContentBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentbodyConvertAsyncBulkTasks: t.procedure
    .input(z.object({ ids: z.array(z.string()) }))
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
      z.object({
        name: z.string(),
        type: z.enum(['page', 'blogpost', 'attachment', 'page_template']).exactOptional(),
        start: z.int32().default(0).exactOptional(),
        limit: z.int32().default(200).exactOptional(),
      }),
    )
    .output(LabelDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiGroup: t.procedure
    .input(
      z.object({
        start: z.int32().min(0).default(0).exactOptional(),
        limit: z.int32().min(0).default(200).exactOptional(),
        accessType: z.enum(['user', 'admin', 'site-admin']).exactOptional(),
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
    .input(z.object({ id: z.string() }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiGroupById: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWikiRestApiGroupPicker: t.procedure
    .input(
      z.object({
        query: z.string(),
        start: z.int32().min(0).default(0).exactOptional(),
        limit: z.int32().min(0).default(200).exactOptional(),
        shouldReturnTotalSize: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(GroupArrayWithLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiGroupGroupIdMembersByGroupId: t.procedure
    .input(
      z.object({
        groupId: z.string(),
        start: z.int32().min(0).default(0).exactOptional(),
        limit: z.int32().min(0).default(200).exactOptional(),
        shouldReturnTotalSize: z.boolean().default(false).exactOptional(),
        expand: z
          .array(z.enum(['operations', 'personalSpace', 'isExternalCollaborator']))
          .exactOptional(),
      }),
    )
    .output(UserArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiGroupUserByGroupId: t.procedure
    .input(z.object({ groupId: z.string(), accountId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiGroupUserByGroupId: t.procedure
    .input(
      z.object({
        groupId: z.string(),
        accountId: z.string(),
        key: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiLongtask: t.procedure
    .input(
      z.object({
        key: z.string().exactOptional(),
        start: z.int32().min(0).default(0).exactOptional(),
        limit: z.int32().min(0).default(100).exactOptional(),
      }),
    )
    .output(LongTaskStatusArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiLongtaskId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(LongTaskStatusWithLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetType: t.procedure
    .input(
      z.object({
        relationName: z.string(),
        sourceType: z.enum(['user', 'content', 'space']),
        sourceKey: z.string(),
        targetType: z.enum(['user', 'content', 'space']),
        sourceStatus: z.string().exactOptional(),
        targetStatus: z.string().exactOptional(),
        sourceVersion: z.int32().exactOptional(),
        targetVersion: z.int32().exactOptional(),
        expand: z.array(z.enum(['relationData', 'source', 'target'])).exactOptional(),
        start: z.int32().min(0).default(0).exactOptional(),
        limit: z.int32().min(0).default(25).exactOptional(),
      }),
    )
    .output(RelationArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKey: t.procedure
    .input(
      z.object({
        relationName: z.string(),
        sourceType: z.enum(['user', 'content', 'space']),
        sourceKey: z.string(),
        targetType: z.enum(['user', 'content', 'space']),
        targetKey: z.string(),
        sourceStatus: z.string().exactOptional(),
        targetStatus: z.string().exactOptional(),
        sourceVersion: z.int32().exactOptional(),
        targetVersion: z.int32().exactOptional(),
        expand: z.array(z.enum(['relationData', 'source', 'target'])).exactOptional(),
      }),
    )
    .output(RelationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKey: t.procedure
    .input(
      z.object({
        relationName: z.string(),
        sourceType: z.enum(['user', 'content', 'space']),
        sourceKey: z.string(),
        targetType: z.enum(['user', 'content', 'space']),
        targetKey: z.string(),
        sourceStatus: z.string().exactOptional(),
        targetStatus: z.string().exactOptional(),
        sourceVersion: z.int32().exactOptional(),
        targetVersion: z.int32().exactOptional(),
      }),
    )
    .output(RelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKey: t.procedure
    .input(
      z.object({
        relationName: z.string(),
        sourceType: z.enum(['user', 'content', 'space']),
        sourceKey: z.string(),
        targetType: z.enum(['user', 'content', 'space']),
        targetKey: z.string(),
        sourceStatus: z.string().exactOptional(),
        targetStatus: z.string().exactOptional(),
        sourceVersion: z.int32().exactOptional(),
        targetVersion: z.int32().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceType: t.procedure
    .input(
      z.object({
        relationName: z.string(),
        sourceType: z.enum(['user', 'content', 'space']),
        targetType: z.enum(['user', 'content', 'space']),
        targetKey: z.string(),
        sourceStatus: z.string().exactOptional(),
        targetStatus: z.string().exactOptional(),
        sourceVersion: z.int32().exactOptional(),
        targetVersion: z.int32().exactOptional(),
        expand: z.array(z.enum(['relationData', 'source', 'target'])).exactOptional(),
        start: z.int32().min(0).default(0).exactOptional(),
        limit: z.int32().min(0).default(25).exactOptional(),
      }),
    )
    .output(RelationArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSearch: t.procedure
    .input(
      z.object({
        cql: z.string(),
        cqlcontext: z.string().exactOptional(),
        cursor: z.string().exactOptional(),
        next: z.boolean().default(false).exactOptional(),
        prev: z.boolean().default(false).exactOptional(),
        limit: z.int32().min(0).default(25).exactOptional(),
        start: z.int32().min(0).default(0).exactOptional(),
        includeArchivedSpaces: z.boolean().default(false).exactOptional(),
        excludeCurrentSpaces: z.boolean().default(false).exactOptional(),
        excerpt: z
          .enum(['highlight', 'indexed', 'none', 'highlight_unescaped', 'indexed_unescaped'])
          .default('highlight')
          .exactOptional(),
        sitePermissionTypeFilter: z
          .enum(['all', 'externalCollaborator', 'none'])
          .default('none')
          .exactOptional(),
        _: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        expand: z.array(z.string()).exactOptional(),
      }),
    )
    .output(SearchPageResponseSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSearchUser: t.procedure
    .input(
      z.object({
        cql: z.string(),
        start: z.int32().min(0).default(0).exactOptional(),
        limit: z.int32().min(0).default(25).exactOptional(),
        expand: z.array(z.string()).exactOptional(),
        sitePermissionTypeFilter: z
          .enum(['all', 'externalCollaborator', 'none'])
          .default('none')
          .exactOptional(),
      }),
    )
    .output(SearchPageResponseSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSettingsLookandfeel: t.procedure
    .input(z.object({ spaceKey: z.string().exactOptional() }))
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
      z.object({
        spaceKey: z.string().exactOptional(),
        headings: z.object({ color: z.string() }),
        links: z.object({ color: z.string() }),
        menus: MenusLookAndFeelSchema,
        header: HeaderLookAndFeelSchema,
        horizontalHeader: HorizontalHeaderLookAndFeelSchema.exactOptional(),
        content: ContentLookAndFeelSchema,
        bordersAndDividers: z.object({ color: z.string() }),
        spaceReference: z.object({}).nullable().exactOptional(),
      }),
    )
    .output(LookAndFeelWithLinksSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiSettingsLookandfeelCustom: t.procedure
    .input(z.object({ spaceKey: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSettingsSystemInfo: t.procedure.output(SystemInfoEntitySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWikiRestApiSettingsTheme: t.procedure
    .input(
      z.object({
        start: z.int32().min(0).default(0).exactOptional(),
        limit: z.int32().min(0).default(100).exactOptional(),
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
    .input(z.object({ themeKey: z.string() }))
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
      z.object({
        spaceKey: z.string(),
        name: z
          .string()
          .max(200)
          .nullable()
          .meta({ description: 'The updated name of the space.' })
          .exactOptional(),
        description: SpaceDescriptionCreateSchema.exactOptional(),
        homepage: z
          .object({})
          .nullable()
          .meta({ description: 'The updated homepage for this space' })
          .exactOptional(),
        type: z.string().meta({ description: 'The updated type for this space.' }).exactOptional(),
        status: z
          .string()
          .nullable()
          .meta({ description: 'The updated status for this space.' })
          .exactOptional(),
      }),
    )
    .output(SpaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiSpaceSpaceKey: t.procedure
    .input(z.object({ spaceKey: z.string() }))
    .output(LongTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiSpaceSpaceKeyPermission: t.procedure
    .input(
      z.object({
        spaceKey: z.string(),
        subject: PermissionSubjectSchema,
        operation: z.object({
          key: z.enum([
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
          target: z
            .enum(['page', 'blogpost', 'comment', 'attachment', 'space'])
            .meta({ description: 'The space or content type that the operation applies to.' }),
        }),
        _links: GenericLinksSchema.exactOptional(),
      }),
    )
    .output(SpacePermissionV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiSpaceSpaceKeyPermissionCustomContent: t.procedure
    .input(
      z.object({
        spaceKey: z.string(),
        subject: PermissionSubjectSchema,
        operations: z.array(
          z.object({
            key: z.enum(['read', 'create', 'delete']).meta({ description: 'The operation type' }),
            target: z.string().meta({ description: 'The custom content type' }),
            access: z.boolean().meta({ description: 'Grant or restrict access' }),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiSpaceSpaceKeyPermissionId: t.procedure
    .input(z.object({ spaceKey: z.string(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeySettings: t.procedure
    .input(z.object({ spaceKey: z.string() }))
    .output(SpaceSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiSpaceSpaceKeySettings: t.procedure
    .input(
      z.object({
        spaceKey: z.string(),
        routeOverrideEnabled: z
          .boolean()
          .meta({
            description:
              'Defines whether an override for the space home should be used. This is\nused in conjunction with a space theme provided by an app. For\nexample, if this property is set to true, a theme can display a page\nother than the space homepage when users visit the root URL for a\nspace. This property allows apps to provide content-only theming\nwithout overriding the space home.',
          })
          .exactOptional(),
        contentMode: z
          .enum(['standard', 'compact'])
          .nullable()
          .meta({
            description:
              'The content rendering mode for the space. Controls spacing and typography\nin the editor and renderer. Valid values are "standard" and "compact".\nWhen set to "compact", content is rendered more densely with smaller\nspacing and typography.',
          })
          .exactOptional(),
      }),
    )
    .output(SpaceSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeyState: t.procedure
    .input(z.object({ spaceKey: z.string() }))
    .output(
      z
        .array(ContentStateSchema)
        .meta({ description: 'Space suggested content states that users can choose from' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeyStateSettings: t.procedure
    .input(z.object({ spaceKey: z.string() }))
    .output(ContentStateSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeyStateContent: t.procedure
    .input(
      z.object({
        spaceKey: z.string(),
        'state-id': z.int32(),
        expand: z.array(z.string()).exactOptional(),
        limit: z.int32().min(0).max(100).default(25).exactOptional(),
        start: z.int32().min(0).exactOptional(),
      }),
    )
    .output(ContentArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeyTheme: t.procedure
    .input(z.object({ spaceKey: z.string() }))
    .output(ThemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiSpaceSpaceKeyTheme: t.procedure
    .input(
      z.object({
        spaceKey: z.string(),
        themeKey: z
          .string()
          .meta({ description: 'The key of the theme to be set as the space theme.' }),
      }),
    )
    .output(ThemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiSpaceSpaceKeyTheme: t.procedure
    .input(z.object({ spaceKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeyWatch: t.procedure
    .input(
      z.object({
        spaceKey: z.string(),
        start: z.string().exactOptional(),
        limit: z.string().exactOptional(),
      }),
    )
    .output(SpaceWatchArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeyLabel: t.procedure
    .input(
      z.object({
        spaceKey: z.string(),
        prefix: z.enum(['global', 'my', 'team']).exactOptional(),
        start: z.int32().min(0).default(0).exactOptional(),
        limit: z.int32().min(0).default(200).exactOptional(),
      }),
    )
    .output(LabelArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiSpaceSpaceKeyLabel: t.procedure
    .input(z.object({ spaceKey: z.string(), body: z.array(LabelCreateSchema) }))
    .output(LabelArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiSpaceSpaceKeyLabel: t.procedure
    .input(z.object({ spaceKey: z.string(), name: z.string(), prefix: z.string().exactOptional() }))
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
      z.object({
        spaceKey: z.string().exactOptional(),
        start: z.int32().min(0).default(0).exactOptional(),
        limit: z.int32().min(0).default(25).exactOptional(),
        expand: z.array(z.enum(['body', 'body.storage'])).exactOptional(),
      }),
    )
    .output(BlueprintTemplateArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiTemplatePage: t.procedure
    .input(
      z.object({
        spaceKey: z.string().exactOptional(),
        start: z.int32().min(0).default(0).exactOptional(),
        limit: z.int32().min(0).default(25).exactOptional(),
        expand: z.array(z.enum(['body', 'body.storage'])).exactOptional(),
      }),
    )
    .output(ContentTemplateArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiTemplateContentTemplateId: t.procedure
    .input(
      z.object({
        contentTemplateId: z.string(),
        expand: z.array(z.enum(['body', 'body.storage'])).exactOptional(),
      }),
    )
    .output(ContentTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiTemplateContentTemplateId: t.procedure
    .input(z.object({ contentTemplateId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUser: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        expand: z
          .array(z.enum(['operations', 'personalSpace', 'isExternalCollaborator']))
          .exactOptional(),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserAnonymous: t.procedure
    .input(z.object({ expand: z.array(z.literal('operations')).exactOptional() }))
    .output(UserAnonymousSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserCurrent: t.procedure
    .input(
      z.object({
        expand: z
          .array(z.enum(['operations', 'personalSpace', 'isExternalCollaborator']))
          .exactOptional(),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserMemberof: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        start: z.int32().min(0).default(0).exactOptional(),
        limit: z.int32().min(0).default(200).exactOptional(),
      }),
    )
    .output(GroupArrayWithLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserBulk: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        expand: z
          .array(z.enum(['operations', 'personalSpace', 'isExternalCollaborator']))
          .exactOptional(),
      }),
    )
    .output(BulkUserLookupArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserWatchContentContentId: t.procedure
    .input(
      z.object({
        contentId: z.string(),
        key: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    )
    .output(UserWatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiUserWatchContentContentId: t.procedure
    .input(
      z.object({
        contentId: z.string(),
        key: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiUserWatchContentContentId: t.procedure
    .input(
      z.object({
        contentId: z.string(),
        key: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserWatchLabelLabelName: t.procedure
    .input(
      z.object({
        labelName: z.string(),
        key: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    )
    .output(UserWatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiUserWatchLabelLabelName: t.procedure
    .input(
      z.object({
        labelName: z.string(),
        key: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiUserWatchLabelLabelName: t.procedure
    .input(
      z.object({
        labelName: z.string(),
        key: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserWatchSpaceSpaceKey: t.procedure
    .input(
      z.object({
        spaceKey: z.string(),
        key: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    )
    .output(UserWatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiUserWatchSpaceSpaceKey: t.procedure
    .input(
      z.object({
        spaceKey: z.string(),
        key: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiUserWatchSpaceSpaceKey: t.procedure
    .input(
      z.object({
        spaceKey: z.string(),
        key: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserEmail: t.procedure
    .input(z.object({ accountId: z.string() }))
    .output(AccountIdEmailRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserEmailBulk: t.procedure
    .input(z.object({ accountId: z.array(z.string()) }))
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
    .input(z.object({ moduleKey: z.array(z.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiAnalyticsContentContentIdViews: t.procedure
    .input(z.object({ contentId: z.string(), fromDate: z.string().exactOptional() }))
    .output(
      z.object({
        id: z.int().meta({ description: 'The content ID.' }).exactOptional(),
        count: z
          .int()
          .meta({ description: 'The total number of views for the content.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiAnalyticsContentContentIdViewers: t.procedure
    .input(z.object({ contentId: z.string(), fromDate: z.string().exactOptional() }))
    .output(
      z.object({
        id: z.int().meta({ description: 'The content ID.' }).exactOptional(),
        count: z
          .int()
          .meta({ description: 'The total number of distinct viewers for the content.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserUserIdProperty: t.procedure
    .input(
      z.object({
        userId: z.string(),
        start: z.int32().min(0).default(0).exactOptional(),
        limit: z.int32().min(0).max(25).default(5).exactOptional(),
      }),
    )
    .output(UserPropertyKeyArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserUserIdPropertyKey: t.procedure
    .input(z.object({ userId: z.string(), key: z.string().regex(/^[-_a-zA-Z0-9]+$/) }))
    .output(UserPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiUserUserIdPropertyKey: t.procedure
    .input(
      z.object({
        userId: z.string(),
        key: z.string().regex(/^[-_a-zA-Z0-9]+$/),
        value: z.looseObject({}).meta({ description: 'The value of the user property.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiUserUserIdPropertyKey: t.procedure
    .input(
      z.object({
        userId: z.string(),
        key: z.string().regex(/^[-_a-zA-Z0-9]+$/),
        value: z.looseObject({}).meta({ description: 'The value of the user property.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiUserUserIdPropertyKey: t.procedure
    .input(z.object({ userId: z.string(), key: z.string().regex(/^[-_a-zA-Z0-9]+$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
