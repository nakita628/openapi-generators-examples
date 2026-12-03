import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseCollectionPaginationCountResponseSchema,
  BaseDeltaFunctionResponseSchema,
  MicrosoftGraphColumnDefinitionCollectionResponseSchema,
  MicrosoftGraphColumnDefinitionSchema,
  MicrosoftGraphColumnLinkCollectionResponseSchema,
  MicrosoftGraphColumnLinkSchema,
  MicrosoftGraphContentTypeCollectionResponseSchema,
  MicrosoftGraphContentTypeSchema,
  MicrosoftGraphDocumentSetVersionCollectionResponseSchema,
  MicrosoftGraphDocumentSetVersionSchema,
  MicrosoftGraphDriveCollectionResponseSchema,
  MicrosoftGraphDriveItemCollectionResponseSchema,
  MicrosoftGraphDriveItemSchema,
  MicrosoftGraphDriveItemUploadablePropertiesSchema,
  MicrosoftGraphDriveItemVersionCollectionResponseSchema,
  MicrosoftGraphDriveItemVersionSchema,
  MicrosoftGraphDriveRecipientSchema,
  MicrosoftGraphDriveSchema,
  MicrosoftGraphFieldValueSetSchema,
  MicrosoftGraphItemActivityCollectionResponseSchema,
  MicrosoftGraphItemActivitySchema,
  MicrosoftGraphItemActivityStatCollectionResponseSchema,
  MicrosoftGraphItemActivityStatSchema,
  MicrosoftGraphItemAnalyticsSchema,
  MicrosoftGraphItemPreviewInfoSchema,
  MicrosoftGraphItemReferenceSchema,
  MicrosoftGraphJsonSchema,
  MicrosoftGraphListItemCollectionResponseSchema,
  MicrosoftGraphListItemSchema,
  MicrosoftGraphListItemVersionCollectionResponseSchema,
  MicrosoftGraphListItemVersionSchema,
  MicrosoftGraphListSchema,
  MicrosoftGraphPermissionCollectionResponseSchema,
  MicrosoftGraphPermissionSchema,
  MicrosoftGraphRichLongRunningOperationCollectionResponseSchema,
  MicrosoftGraphRichLongRunningOperationSchema,
  MicrosoftGraphSubscriptionCollectionResponseSchema,
  MicrosoftGraphSubscriptionSchema,
  MicrosoftGraphThumbnailSetCollectionResponseSchema,
  MicrosoftGraphThumbnailSetSchema,
  MicrosoftGraphUploadSessionSchema,
  MicrosoftGraphWorkbookApplicationSchema,
  MicrosoftGraphWorkbookChartAreaFormatSchema,
  MicrosoftGraphWorkbookChartAxesSchema,
  MicrosoftGraphWorkbookChartAxisFormatSchema,
  MicrosoftGraphWorkbookChartAxisSchema,
  MicrosoftGraphWorkbookChartAxisTitleFormatSchema,
  MicrosoftGraphWorkbookChartAxisTitleSchema,
  MicrosoftGraphWorkbookChartCollectionResponseSchema,
  MicrosoftGraphWorkbookChartDataLabelFormatSchema,
  MicrosoftGraphWorkbookChartDataLabelsSchema,
  MicrosoftGraphWorkbookChartFillSchema,
  MicrosoftGraphWorkbookChartFontSchema,
  MicrosoftGraphWorkbookChartGridlinesFormatSchema,
  MicrosoftGraphWorkbookChartGridlinesSchema,
  MicrosoftGraphWorkbookChartLegendFormatSchema,
  MicrosoftGraphWorkbookChartLegendSchema,
  MicrosoftGraphWorkbookChartLineFormatSchema,
  MicrosoftGraphWorkbookChartPointCollectionResponseSchema,
  MicrosoftGraphWorkbookChartPointFormatSchema,
  MicrosoftGraphWorkbookChartPointSchema,
  MicrosoftGraphWorkbookChartSchema,
  MicrosoftGraphWorkbookChartSeriesCollectionResponseSchema,
  MicrosoftGraphWorkbookChartSeriesFormatSchema,
  MicrosoftGraphWorkbookChartSeriesSchema,
  MicrosoftGraphWorkbookChartTitleFormatSchema,
  MicrosoftGraphWorkbookChartTitleSchema,
  MicrosoftGraphWorkbookCommentCollectionResponseSchema,
  MicrosoftGraphWorkbookCommentReplyCollectionResponseSchema,
  MicrosoftGraphWorkbookCommentReplySchema,
  MicrosoftGraphWorkbookCommentSchema,
  MicrosoftGraphWorkbookFilterCriteriaSchema,
  MicrosoftGraphWorkbookFilterSchema,
  MicrosoftGraphWorkbookFunctionResultSchema,
  MicrosoftGraphWorkbookFunctionsSchema,
  MicrosoftGraphWorkbookIconSchema,
  MicrosoftGraphWorkbookNamedItemCollectionResponseSchema,
  MicrosoftGraphWorkbookNamedItemSchema,
  MicrosoftGraphWorkbookOperationCollectionResponseSchema,
  MicrosoftGraphWorkbookOperationSchema,
  MicrosoftGraphWorkbookPivotTableCollectionResponseSchema,
  MicrosoftGraphWorkbookPivotTableSchema,
  MicrosoftGraphWorkbookRangeSchema,
  MicrosoftGraphWorkbookSchema,
  MicrosoftGraphWorkbookSessionInfoSchema,
  MicrosoftGraphWorkbookSortFieldSchema,
  MicrosoftGraphWorkbookTableCollectionResponseSchema,
  MicrosoftGraphWorkbookTableColumnCollectionResponseSchema,
  MicrosoftGraphWorkbookTableColumnSchema,
  MicrosoftGraphWorkbookTableRowCollectionResponseSchema,
  MicrosoftGraphWorkbookTableRowSchema,
  MicrosoftGraphWorkbookTableSchema,
  MicrosoftGraphWorkbookTableSortSchema,
  MicrosoftGraphWorkbookWorksheetCollectionResponseSchema,
  MicrosoftGraphWorkbookWorksheetProtectionOptionsSchema,
  MicrosoftGraphWorkbookWorksheetProtectionSchema,
  MicrosoftGraphWorkbookWorksheetSchema,
  ReferenceNumericSchema,
} from '../components'

const t = initTRPC.create()

export const drivesRouter = t.router({
  getDrives: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'eTag',
              'eTag desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'name',
              'name desc',
              'parentReference',
              'parentReference desc',
              'webUrl',
              'webUrl desc',
              'driveType',
              'driveType desc',
              'owner',
              'owner desc',
              'quota',
              'quota desc',
              'sharePointIds',
              'sharePointIds desc',
              'system',
              'system desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'driveType',
              'owner',
              'quota',
              'sharePointIds',
              'system',
              'createdByUser',
              'lastModifiedByUser',
              'bundles',
              'following',
              'items',
              'list',
              'root',
              'special',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'createdByUser',
              'lastModifiedByUser',
              'bundles',
              'following',
              'items',
              'list',
              'root',
              'special',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDriveCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrives: t.procedure
    .input(MicrosoftGraphDriveSchema)
    .output(MicrosoftGraphDriveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'driveType',
              'owner',
              'quota',
              'sharePointIds',
              'system',
              'createdByUser',
              'lastModifiedByUser',
              'bundles',
              'following',
              'items',
              'list',
              'root',
              'special',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'createdByUser',
              'lastModifiedByUser',
              'bundles',
              'following',
              'items',
              'list',
              'root',
              'special',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDriveSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveId: t.procedure.input(z.object({ 'drive-id': z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDrivesDriveId: t.procedure
    .input(z.object({ 'drive-id': z.string(), body: MicrosoftGraphDriveSchema }))
    .output(MicrosoftGraphDriveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdBundles: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'eTag',
              'eTag desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'name',
              'name desc',
              'parentReference',
              'parentReference desc',
              'webUrl',
              'webUrl desc',
              'audio',
              'audio desc',
              'bundle',
              'bundle desc',
              'content',
              'content desc',
              'cTag',
              'cTag desc',
              'deleted',
              'deleted desc',
              'file',
              'file desc',
              'fileSystemInfo',
              'fileSystemInfo desc',
              'folder',
              'folder desc',
              'image',
              'image desc',
              'location',
              'location desc',
              'malware',
              'malware desc',
              'package',
              'package desc',
              'pendingOperations',
              'pendingOperations desc',
              'photo',
              'photo desc',
              'publication',
              'publication desc',
              'remoteItem',
              'remoteItem desc',
              'root',
              'root desc',
              'searchResult',
              'searchResult desc',
              'shared',
              'shared desc',
              'sharepointIds',
              'sharepointIds desc',
              'size',
              'size desc',
              'specialFolder',
              'specialFolder desc',
              'video',
              'video desc',
              'webDavUrl',
              'webDavUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'audio',
              'bundle',
              'content',
              'cTag',
              'deleted',
              'file',
              'fileSystemInfo',
              'folder',
              'image',
              'location',
              'malware',
              'package',
              'pendingOperations',
              'photo',
              'publication',
              'remoteItem',
              'root',
              'searchResult',
              'shared',
              'sharepointIds',
              'size',
              'specialFolder',
              'video',
              'webDavUrl',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDriveItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdBundlesCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdBundlesDriveItemId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'audio',
              'bundle',
              'content',
              'cTag',
              'deleted',
              'file',
              'fileSystemInfo',
              'folder',
              'image',
              'location',
              'malware',
              'package',
              'pendingOperations',
              'photo',
              'publication',
              'remoteItem',
              'root',
              'searchResult',
              'shared',
              'sharepointIds',
              'size',
              'specialFolder',
              'video',
              'webDavUrl',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdBundlesDriveItemIdContent: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdBundlesDriveItemIdContent: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdFollowing: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'eTag',
              'eTag desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'name',
              'name desc',
              'parentReference',
              'parentReference desc',
              'webUrl',
              'webUrl desc',
              'audio',
              'audio desc',
              'bundle',
              'bundle desc',
              'content',
              'content desc',
              'cTag',
              'cTag desc',
              'deleted',
              'deleted desc',
              'file',
              'file desc',
              'fileSystemInfo',
              'fileSystemInfo desc',
              'folder',
              'folder desc',
              'image',
              'image desc',
              'location',
              'location desc',
              'malware',
              'malware desc',
              'package',
              'package desc',
              'pendingOperations',
              'pendingOperations desc',
              'photo',
              'photo desc',
              'publication',
              'publication desc',
              'remoteItem',
              'remoteItem desc',
              'root',
              'root desc',
              'searchResult',
              'searchResult desc',
              'shared',
              'shared desc',
              'sharepointIds',
              'sharepointIds desc',
              'size',
              'size desc',
              'specialFolder',
              'specialFolder desc',
              'video',
              'video desc',
              'webDavUrl',
              'webDavUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'audio',
              'bundle',
              'content',
              'cTag',
              'deleted',
              'file',
              'fileSystemInfo',
              'folder',
              'image',
              'location',
              'malware',
              'package',
              'pendingOperations',
              'photo',
              'publication',
              'remoteItem',
              'root',
              'searchResult',
              'shared',
              'sharepointIds',
              'size',
              'specialFolder',
              'video',
              'webDavUrl',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDriveItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdFollowingCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdFollowingDriveItemId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'audio',
              'bundle',
              'content',
              'cTag',
              'deleted',
              'file',
              'fileSystemInfo',
              'folder',
              'image',
              'location',
              'malware',
              'package',
              'pendingOperations',
              'photo',
              'publication',
              'remoteItem',
              'root',
              'searchResult',
              'shared',
              'sharepointIds',
              'size',
              'specialFolder',
              'video',
              'webDavUrl',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdFollowingDriveItemIdContent: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdFollowingDriveItemIdContent: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItems: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'eTag',
              'eTag desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'name',
              'name desc',
              'parentReference',
              'parentReference desc',
              'webUrl',
              'webUrl desc',
              'audio',
              'audio desc',
              'bundle',
              'bundle desc',
              'content',
              'content desc',
              'cTag',
              'cTag desc',
              'deleted',
              'deleted desc',
              'file',
              'file desc',
              'fileSystemInfo',
              'fileSystemInfo desc',
              'folder',
              'folder desc',
              'image',
              'image desc',
              'location',
              'location desc',
              'malware',
              'malware desc',
              'package',
              'package desc',
              'pendingOperations',
              'pendingOperations desc',
              'photo',
              'photo desc',
              'publication',
              'publication desc',
              'remoteItem',
              'remoteItem desc',
              'root',
              'root desc',
              'searchResult',
              'searchResult desc',
              'shared',
              'shared desc',
              'sharepointIds',
              'sharepointIds desc',
              'size',
              'size desc',
              'specialFolder',
              'specialFolder desc',
              'video',
              'video desc',
              'webDavUrl',
              'webDavUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'audio',
              'bundle',
              'content',
              'cTag',
              'deleted',
              'file',
              'fileSystemInfo',
              'folder',
              'image',
              'location',
              'malware',
              'package',
              'pendingOperations',
              'photo',
              'publication',
              'remoteItem',
              'root',
              'searchResult',
              'shared',
              'sharepointIds',
              'size',
              'specialFolder',
              'video',
              'webDavUrl',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDriveItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItems: t.procedure
    .input(z.object({ 'drive-id': z.string(), body: MicrosoftGraphDriveItemSchema }))
    .output(MicrosoftGraphDriveItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'audio',
              'bundle',
              'content',
              'cTag',
              'deleted',
              'file',
              'fileSystemInfo',
              'folder',
              'image',
              'location',
              'malware',
              'package',
              'pendingOperations',
              'photo',
              'publication',
              'remoteItem',
              'root',
              'searchResult',
              'shared',
              'sharepointIds',
              'size',
              'specialFolder',
              'video',
              'webDavUrl',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemId: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        body: MicrosoftGraphDriveItemSchema,
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdAnalytics: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $select: z
          .array(z.enum(['id', 'allTime', 'itemActivityStats', 'lastSevenDays']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'allTime', 'itemActivityStats', 'lastSevenDays']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphItemAnalyticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdAnalytics: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdAnalytics: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        body: MicrosoftGraphItemAnalyticsSchema,
      }),
    )
    .output(MicrosoftGraphItemAnalyticsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsAllTime: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'access',
              'create',
              'delete',
              'edit',
              'endDateTime',
              'incompleteData',
              'isTrending',
              'move',
              'startDateTime',
              'activities',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'activities']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphItemActivityStatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStats: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'access',
              'access desc',
              'create',
              'create desc',
              'delete',
              'delete desc',
              'edit',
              'edit desc',
              'endDateTime',
              'endDateTime desc',
              'incompleteData',
              'incompleteData desc',
              'isTrending',
              'isTrending desc',
              'move',
              'move desc',
              'startDateTime',
              'startDateTime desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'access',
              'create',
              'delete',
              'edit',
              'endDateTime',
              'incompleteData',
              'isTrending',
              'move',
              'startDateTime',
              'activities',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'activities']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphItemActivityStatCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStats: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        body: MicrosoftGraphItemActivityStatSchema,
      }),
    )
    .output(MicrosoftGraphItemActivityStatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'itemActivityStat-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'access',
              'create',
              'delete',
              'edit',
              'endDateTime',
              'incompleteData',
              'isTrending',
              'move',
              'startDateTime',
              'activities',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'activities']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphItemActivityStatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'itemActivityStat-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'itemActivityStat-id': z.string(),
        body: MicrosoftGraphItemActivityStatSchema,
      }),
    )
    .output(MicrosoftGraphItemActivityStatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivities:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'itemActivityStat-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'access',
                'access desc',
                'activityDateTime',
                'activityDateTime desc',
                'actor',
                'actor desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.enum(['id', 'access', 'activityDateTime', 'actor', 'driveItem']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'driveItem']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphItemActivityCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivities:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'itemActivityStat-id': z.string(),
          body: MicrosoftGraphItemActivitySchema,
        }),
      )
      .output(MicrosoftGraphItemActivitySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivitiesCount:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'itemActivityStat-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivitiesItemActivityId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'itemActivityStat-id': z.string(),
          'itemActivity-id': z.string(),
          $select: z
            .array(z.enum(['id', 'access', 'activityDateTime', 'actor', 'driveItem']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'driveItem']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphItemActivitySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivitiesItemActivityId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'itemActivityStat-id': z.string(),
          'itemActivity-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivitiesItemActivityId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'itemActivityStat-id': z.string(),
          'itemActivity-id': z.string(),
          body: MicrosoftGraphItemActivitySchema,
        }),
      )
      .output(MicrosoftGraphItemActivitySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivitiesItemActivityIdDriveItem:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'itemActivityStat-id': z.string(),
          'itemActivity-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'createdBy',
                'createdDateTime',
                'description',
                'eTag',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'name',
                'parentReference',
                'webUrl',
                'audio',
                'bundle',
                'content',
                'cTag',
                'deleted',
                'file',
                'fileSystemInfo',
                'folder',
                'image',
                'location',
                'malware',
                'package',
                'pendingOperations',
                'photo',
                'publication',
                'remoteItem',
                'root',
                'searchResult',
                'shared',
                'sharepointIds',
                'size',
                'specialFolder',
                'video',
                'webDavUrl',
                'createdByUser',
                'lastModifiedByUser',
                'workbook',
                'analytics',
                'children',
                'listItem',
                'permissions',
                'subscriptions',
                'thumbnails',
                'versions',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
                '*',
                'createdByUser',
                'lastModifiedByUser',
                'workbook',
                'analytics',
                'children',
                'listItem',
                'permissions',
                'subscriptions',
                'thumbnails',
                'versions',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphDriveItemSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivitiesItemActivityIdDriveItemContent:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'itemActivityStat-id': z.string(),
          'itemActivity-id': z.string(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivitiesItemActivityIdDriveItemContent:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'itemActivityStat-id': z.string(),
          'itemActivity-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsLastSevenDays: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'access',
              'create',
              'delete',
              'edit',
              'endDateTime',
              'incompleteData',
              'isTrending',
              'move',
              'startDateTime',
              'activities',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'activities']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphItemActivityStatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdChildren: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'eTag',
              'eTag desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'name',
              'name desc',
              'parentReference',
              'parentReference desc',
              'webUrl',
              'webUrl desc',
              'audio',
              'audio desc',
              'bundle',
              'bundle desc',
              'content',
              'content desc',
              'cTag',
              'cTag desc',
              'deleted',
              'deleted desc',
              'file',
              'file desc',
              'fileSystemInfo',
              'fileSystemInfo desc',
              'folder',
              'folder desc',
              'image',
              'image desc',
              'location',
              'location desc',
              'malware',
              'malware desc',
              'package',
              'package desc',
              'pendingOperations',
              'pendingOperations desc',
              'photo',
              'photo desc',
              'publication',
              'publication desc',
              'remoteItem',
              'remoteItem desc',
              'root',
              'root desc',
              'searchResult',
              'searchResult desc',
              'shared',
              'shared desc',
              'sharepointIds',
              'sharepointIds desc',
              'size',
              'size desc',
              'specialFolder',
              'specialFolder desc',
              'video',
              'video desc',
              'webDavUrl',
              'webDavUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'audio',
              'bundle',
              'content',
              'cTag',
              'deleted',
              'file',
              'fileSystemInfo',
              'folder',
              'image',
              'location',
              'malware',
              'package',
              'pendingOperations',
              'photo',
              'publication',
              'remoteItem',
              'root',
              'searchResult',
              'shared',
              'sharepointIds',
              'size',
              'specialFolder',
              'video',
              'webDavUrl',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDriveItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdChildren: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        body: MicrosoftGraphDriveItemSchema,
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdChildrenCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdChildrenDriveItemId1: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'driveItem-id1': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'audio',
              'bundle',
              'content',
              'cTag',
              'deleted',
              'file',
              'fileSystemInfo',
              'folder',
              'image',
              'location',
              'malware',
              'package',
              'pendingOperations',
              'photo',
              'publication',
              'remoteItem',
              'root',
              'searchResult',
              'shared',
              'sharepointIds',
              'size',
              'specialFolder',
              'video',
              'webDavUrl',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdChildrenDriveItemId1Content: t.procedure
    .input(
      z.object({ 'drive-id': z.string(), 'driveItem-id': z.string(), 'driveItem-id1': z.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdItemsDriveItemIdChildrenDriveItemId1Content: t.procedure
    .input(
      z.object({ 'drive-id': z.string(), 'driveItem-id': z.string(), 'driveItem-id1': z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdContent: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdItemsDriveItemIdContent: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdListItem: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'contentType',
              'sharepointIds',
              'createdByUser',
              'lastModifiedByUser',
              'analytics',
              'documentSetVersions',
              'driveItem',
              'fields',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'createdByUser',
              'lastModifiedByUser',
              'analytics',
              'documentSetVersions',
              'driveItem',
              'fields',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphListItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphCheckin: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        checkInAs: z.string().nullable().exactOptional(),
        comment: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphCheckout: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphCopy: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        name: z.string().nullable().exactOptional(),
        parentReference: z
          .union([MicrosoftGraphItemReferenceSchema, z.object({}).nullable()])
          .exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphDriveItemSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphCreateLink: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        expirationDateTime: z.iso
          .datetime({ offset: true })
          .regex(
            /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
          )
          .nullable()
          .exactOptional(),
        message: z.string().nullable().exactOptional(),
        password: z.string().nullable().exactOptional(),
        retainInheritedPermissions: z.boolean().nullable().default(false).exactOptional(),
        scope: z.string().nullable().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphPermissionSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphCreateUploadSession: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        item: z
          .union([MicrosoftGraphDriveItemUploadablePropertiesSchema, z.object({}).nullable()])
          .exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphUploadSessionSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdMicrosoftGraphDelta: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'audio',
              'bundle',
              'content',
              'cTag',
              'deleted',
              'file',
              'fileSystemInfo',
              'folder',
              'image',
              'location',
              'malware',
              'package',
              'pendingOperations',
              'photo',
              'publication',
              'remoteItem',
              'root',
              'searchResult',
              'shared',
              'sharepointIds',
              'size',
              'specialFolder',
              'video',
              'webDavUrl',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'eTag',
              'eTag desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'name',
              'name desc',
              'parentReference',
              'parentReference desc',
              'webUrl',
              'webUrl desc',
              'audio',
              'audio desc',
              'bundle',
              'bundle desc',
              'content',
              'content desc',
              'cTag',
              'cTag desc',
              'deleted',
              'deleted desc',
              'file',
              'file desc',
              'fileSystemInfo',
              'fileSystemInfo desc',
              'folder',
              'folder desc',
              'image',
              'image desc',
              'location',
              'location desc',
              'malware',
              'malware desc',
              'package',
              'package desc',
              'pendingOperations',
              'pendingOperations desc',
              'photo',
              'photo desc',
              'publication',
              'publication desc',
              'remoteItem',
              'remoteItem desc',
              'root',
              'root desc',
              'searchResult',
              'searchResult desc',
              'shared',
              'shared desc',
              'sharepointIds',
              'sharepointIds desc',
              'size',
              'size desc',
              'specialFolder',
              'specialFolder desc',
              'video',
              'video desc',
              'webDavUrl',
              'webDavUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseDeltaFunctionResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphDriveItemSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdMicrosoftGraphDeltaTokenToken: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        token: z.string().nullable(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'audio',
              'bundle',
              'content',
              'cTag',
              'deleted',
              'file',
              'fileSystemInfo',
              'folder',
              'image',
              'location',
              'malware',
              'package',
              'pendingOperations',
              'photo',
              'publication',
              'remoteItem',
              'root',
              'searchResult',
              'shared',
              'sharepointIds',
              'size',
              'specialFolder',
              'video',
              'webDavUrl',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'eTag',
              'eTag desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'name',
              'name desc',
              'parentReference',
              'parentReference desc',
              'webUrl',
              'webUrl desc',
              'audio',
              'audio desc',
              'bundle',
              'bundle desc',
              'content',
              'content desc',
              'cTag',
              'cTag desc',
              'deleted',
              'deleted desc',
              'file',
              'file desc',
              'fileSystemInfo',
              'fileSystemInfo desc',
              'folder',
              'folder desc',
              'image',
              'image desc',
              'location',
              'location desc',
              'malware',
              'malware desc',
              'package',
              'package desc',
              'pendingOperations',
              'pendingOperations desc',
              'photo',
              'photo desc',
              'publication',
              'publication desc',
              'remoteItem',
              'remoteItem desc',
              'root',
              'root desc',
              'searchResult',
              'searchResult desc',
              'shared',
              'shared desc',
              'sharepointIds',
              'sharepointIds desc',
              'size',
              'size desc',
              'specialFolder',
              'specialFolder desc',
              'video',
              'video desc',
              'webDavUrl',
              'webDavUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseDeltaFunctionResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphDriveItemSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphFollow: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string() }))
    .output(z.union([MicrosoftGraphDriveItemSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdMicrosoftGraphGetActivitiesByInterval: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'access',
              'create',
              'delete',
              'edit',
              'endDateTime',
              'incompleteData',
              'isTrending',
              'move',
              'startDateTime',
              'activities',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'access',
              'access desc',
              'create',
              'create desc',
              'delete',
              'delete desc',
              'edit',
              'edit desc',
              'endDateTime',
              'endDateTime desc',
              'incompleteData',
              'incompleteData desc',
              'isTrending',
              'isTrending desc',
              'move',
              'move desc',
              'startDateTime',
              'startDateTime desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphItemActivityStatSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdMicrosoftGraphGetActivitiesByIntervalStartDateTimeStartDateTimeEndDateTimeEndDateTimeIntervalInterval:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          startDateTime: z.string().nullable(),
          endDateTime: z.string().nullable(),
          interval: z.string().nullable(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'access',
                'create',
                'delete',
                'edit',
                'endDateTime',
                'incompleteData',
                'isTrending',
                'move',
                'startDateTime',
                'activities',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'access',
                'access desc',
                'create',
                'create desc',
                'delete',
                'delete desc',
                'edit',
                'edit desc',
                'endDateTime',
                'endDateTime desc',
                'incompleteData',
                'incompleteData desc',
                'isTrending',
                'isTrending desc',
                'move',
                'move desc',
                'startDateTime',
                'startDateTime desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(z.union([MicrosoftGraphItemActivityStatSchema, z.object({}).nullable()]))
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphInvite: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        expirationDateTime: z.string().nullable().exactOptional(),
        message: z.string().nullable().exactOptional(),
        password: z.string().nullable().exactOptional(),
        recipients: z.array(MicrosoftGraphDriveRecipientSchema).exactOptional(),
        requireSignIn: z.boolean().nullable().default(false).exactOptional(),
        retainInheritedPermissions: z.boolean().nullable().default(false).exactOptional(),
        roles: z.array(z.string().nullable()).exactOptional(),
        sendInvitation: z.boolean().nullable().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphPermissionSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphPreview: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        page: z.string().nullable().exactOptional(),
        zoom: z.xor([z.number(), z.string(), ReferenceNumericSchema]).nullable().exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphItemPreviewInfoSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphRestore: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        name: z.string().nullable().exactOptional(),
        parentReference: z
          .union([MicrosoftGraphItemReferenceSchema, z.object({}).nullable()])
          .exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphDriveItemSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdMicrosoftGraphSearchQQ: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        q: z.string().nullable(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'audio',
              'bundle',
              'content',
              'cTag',
              'deleted',
              'file',
              'fileSystemInfo',
              'folder',
              'image',
              'location',
              'malware',
              'package',
              'pendingOperations',
              'photo',
              'publication',
              'remoteItem',
              'root',
              'searchResult',
              'shared',
              'sharepointIds',
              'size',
              'specialFolder',
              'video',
              'webDavUrl',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'eTag',
              'eTag desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'name',
              'name desc',
              'parentReference',
              'parentReference desc',
              'webUrl',
              'webUrl desc',
              'audio',
              'audio desc',
              'bundle',
              'bundle desc',
              'content',
              'content desc',
              'cTag',
              'cTag desc',
              'deleted',
              'deleted desc',
              'file',
              'file desc',
              'fileSystemInfo',
              'fileSystemInfo desc',
              'folder',
              'folder desc',
              'image',
              'image desc',
              'location',
              'location desc',
              'malware',
              'malware desc',
              'package',
              'package desc',
              'pendingOperations',
              'pendingOperations desc',
              'photo',
              'photo desc',
              'publication',
              'publication desc',
              'remoteItem',
              'remoteItem desc',
              'root',
              'root desc',
              'searchResult',
              'searchResult desc',
              'shared',
              'shared desc',
              'sharepointIds',
              'sharepointIds desc',
              'size',
              'size desc',
              'specialFolder',
              'specialFolder desc',
              'video',
              'video desc',
              'webDavUrl',
              'webDavUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphDriveItemSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphUnfollow: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphValidatePermission: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        challengeToken: z.string().nullable().exactOptional(),
        password: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdPermissions: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'expirationDateTime',
              'expirationDateTime desc',
              'grantedTo',
              'grantedTo desc',
              'grantedToIdentities',
              'grantedToIdentities desc',
              'grantedToIdentitiesV2',
              'grantedToIdentitiesV2 desc',
              'grantedToV2',
              'grantedToV2 desc',
              'hasPassword',
              'hasPassword desc',
              'inheritedFrom',
              'inheritedFrom desc',
              'invitation',
              'invitation desc',
              'link',
              'link desc',
              'roles',
              'roles desc',
              'shareId',
              'shareId desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'expirationDateTime',
              'grantedTo',
              'grantedToIdentities',
              'grantedToIdentitiesV2',
              'grantedToV2',
              'hasPassword',
              'inheritedFrom',
              'invitation',
              'link',
              'roles',
              'shareId',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPermissionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdPermissions: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        body: MicrosoftGraphPermissionSchema,
      }),
    )
    .output(MicrosoftGraphPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdPermissionsCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdPermissionsPermissionId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'permission-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'expirationDateTime',
              'grantedTo',
              'grantedToIdentities',
              'grantedToIdentitiesV2',
              'grantedToV2',
              'hasPassword',
              'inheritedFrom',
              'invitation',
              'link',
              'roles',
              'shareId',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdPermissionsPermissionId: t.procedure
    .input(
      z.object({ 'drive-id': z.string(), 'driveItem-id': z.string(), 'permission-id': z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdPermissionsPermissionId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'permission-id': z.string(),
        body: MicrosoftGraphPermissionSchema,
      }),
    )
    .output(MicrosoftGraphPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdPermissionsPermissionIdMicrosoftGraphGrant: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'permission-id': z.string(),
        recipients: z
          .array(z.union([MicrosoftGraphDriveRecipientSchema, z.object({}).nullable()]))
          .exactOptional(),
        roles: z.array(z.string().nullable()).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphPermissionSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdSubscriptions: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'applicationId',
              'applicationId desc',
              'changeType',
              'changeType desc',
              'clientState',
              'clientState desc',
              'creatorId',
              'creatorId desc',
              'encryptionCertificate',
              'encryptionCertificate desc',
              'encryptionCertificateId',
              'encryptionCertificateId desc',
              'expirationDateTime',
              'expirationDateTime desc',
              'includeResourceData',
              'includeResourceData desc',
              'latestSupportedTlsVersion',
              'latestSupportedTlsVersion desc',
              'lifecycleNotificationUrl',
              'lifecycleNotificationUrl desc',
              'notificationQueryOptions',
              'notificationQueryOptions desc',
              'notificationUrl',
              'notificationUrl desc',
              'notificationUrlAppId',
              'notificationUrlAppId desc',
              'resource',
              'resource desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'applicationId',
              'changeType',
              'clientState',
              'creatorId',
              'encryptionCertificate',
              'encryptionCertificateId',
              'expirationDateTime',
              'includeResourceData',
              'latestSupportedTlsVersion',
              'lifecycleNotificationUrl',
              'notificationQueryOptions',
              'notificationUrl',
              'notificationUrlAppId',
              'resource',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSubscriptionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdSubscriptions: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        body: MicrosoftGraphSubscriptionSchema,
      }),
    )
    .output(MicrosoftGraphSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdSubscriptionsCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdSubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'subscription-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'applicationId',
              'changeType',
              'clientState',
              'creatorId',
              'encryptionCertificate',
              'encryptionCertificateId',
              'expirationDateTime',
              'includeResourceData',
              'latestSupportedTlsVersion',
              'lifecycleNotificationUrl',
              'notificationQueryOptions',
              'notificationUrl',
              'notificationUrlAppId',
              'resource',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdSubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'subscription-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdSubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'subscription-id': z.string(),
        body: MicrosoftGraphSubscriptionSchema,
      }),
    )
    .output(MicrosoftGraphSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdSubscriptionsSubscriptionIdMicrosoftGraphReauthorize: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'subscription-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdThumbnails: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'large',
              'large desc',
              'medium',
              'medium desc',
              'small',
              'small desc',
              'source',
              'source desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'large', 'medium', 'small', 'source']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphThumbnailSetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdThumbnails: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        body: MicrosoftGraphThumbnailSetSchema,
      }),
    )
    .output(MicrosoftGraphThumbnailSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdThumbnailsCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdThumbnailsThumbnailSetId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'thumbnailSet-id': z.string(),
        $select: z
          .array(z.enum(['id', 'large', 'medium', 'small', 'source']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphThumbnailSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdThumbnailsThumbnailSetId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'thumbnailSet-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdThumbnailsThumbnailSetId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'thumbnailSet-id': z.string(),
        body: MicrosoftGraphThumbnailSetSchema,
      }),
    )
    .output(MicrosoftGraphThumbnailSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdVersions: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'publication',
              'publication desc',
              'content',
              'content desc',
              'size',
              'size desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'publication',
              'content',
              'size',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDriveItemVersionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdVersions: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        body: MicrosoftGraphDriveItemVersionSchema,
      }),
    )
    .output(MicrosoftGraphDriveItemVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdVersionsCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdVersionsDriveItemVersionId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'driveItemVersion-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'publication',
              'content',
              'size',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDriveItemVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdVersionsDriveItemVersionId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'driveItemVersion-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdVersionsDriveItemVersionId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'driveItemVersion-id': z.string(),
        body: MicrosoftGraphDriveItemVersionSchema,
      }),
    )
    .output(MicrosoftGraphDriveItemVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdVersionsDriveItemVersionIdContent: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'driveItemVersion-id': z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdItemsDriveItemIdVersionsDriveItemVersionIdContent: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'driveItemVersion-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdVersionsDriveItemVersionIdMicrosoftGraphRestoreVersion:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'driveItemVersion-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbook: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'application',
              'comments',
              'functions',
              'names',
              'operations',
              'tables',
              'worksheets',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'application',
              'comments',
              'functions',
              'names',
              'operations',
              'tables',
              'worksheets',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWorkbookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbook: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbook: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        body: MicrosoftGraphWorkbookSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookApplication: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $select: z
          .array(z.enum(['id', 'calculationMode']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWorkbookApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookApplication: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookApplication: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        body: MicrosoftGraphWorkbookApplicationSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookApplicationMicrosoftGraphCalculate: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        calculationType: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookComments: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum(['id', 'id desc', 'content', 'content desc', 'contentType', 'contentType desc']),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'content', 'contentType', 'replies']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'replies']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWorkbookCommentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookComments: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        body: MicrosoftGraphWorkbookCommentSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookCommentsCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookComment-id': z.string(),
        $select: z
          .array(z.enum(['id', 'content', 'contentType', 'replies']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'replies']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWorkbookCommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookComment-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookComment-id': z.string(),
        body: MicrosoftGraphWorkbookCommentSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentIdReplies: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookComment-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum(['id', 'id desc', 'content', 'content desc', 'contentType', 'contentType desc']),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'content', 'contentType']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWorkbookCommentReplyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentIdReplies: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookComment-id': z.string(),
        body: MicrosoftGraphWorkbookCommentReplySchema,
      }),
    )
    .output(MicrosoftGraphWorkbookCommentReplySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentIdRepliesCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookComment-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentIdRepliesWorkbookCommentReplyId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookComment-id': z.string(),
          'workbookCommentReply-id': z.string(),
          $select: z
            .array(z.enum(['id', 'content', 'contentType']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookCommentReplySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentIdRepliesWorkbookCommentReplyId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookComment-id': z.string(),
          'workbookCommentReply-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentIdRepliesWorkbookCommentReplyId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookComment-id': z.string(),
          'workbookCommentReply-id': z.string(),
          body: MicrosoftGraphWorkbookCommentReplySchema,
        }),
      )
      .output(MicrosoftGraphWorkbookCommentReplySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookFunctions: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $select: z
          .array(z.literal('id'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWorkbookFunctionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookFunctions: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookFunctions: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        body: MicrosoftGraphWorkbookFunctionsSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookFunctionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAbs: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAccrInt: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        basis: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        calcMethod: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        firstInterest: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        frequency: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        issue: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        par: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        rate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        settlement: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAccrIntM: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        basis: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        issue: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        par: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        rate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        settlement: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAcos: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAcosh: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAcot: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAcoth: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAmorDegrc: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        basis: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        cost: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        datePurchased: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        firstPeriod: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        period: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        rate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        salvage: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAmorLinc: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        basis: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        cost: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        datePurchased: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        firstPeriod: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        period: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        rate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        salvage: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAnd: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphArabic: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        text: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAreas: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        reference: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAsc: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        text: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAsin: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAsinh: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAtan: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAtan2: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        xNum: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        yNum: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAtanh: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAveDev: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAverage: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAverageA: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAverageIf: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        averageRange: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        criteria: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        range: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAverageIfs: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        averageRange: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBahtText: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBase: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        minLength: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        radix: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBesselI: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        n: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBesselJ: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        n: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBesselK: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        n: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBesselY: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        n: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBetaDist: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        A: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        B: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        alpha: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        beta: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        cumulative: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBetaInv: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        A: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        B: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        alpha: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        beta: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        probability: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBin2Dec: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBin2Hex: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        places: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBin2Oct: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        places: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBinomDist: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        cumulative: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        numberS: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        probabilityS: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        trials: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBinomDistRange: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        numberS: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        numberS2: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        probabilityS: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        trials: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBinomInv: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        alpha: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        probabilityS: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        trials: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBitand: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number1: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        number2: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBitlshift: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        shiftAmount: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBitor: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number1: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        number2: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBitrshift: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        shiftAmount: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBitxor: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number1: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        number2: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCeilingMath: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        mode: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        significance: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCeilingPrecise: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        significance: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphChar: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphChiSqDist: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        cumulative: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        degFreedom: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphChiSqDistRT: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        degFreedom: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphChiSqInv: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        degFreedom: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        probability: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphChiSqInvRT: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        degFreedom: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        probability: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphChoose: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        indexNum: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphClean: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        text: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCode: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        text: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphColumns: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        array: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCombin: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        numberChosen: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCombina: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        numberChosen: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphComplex: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        iNum: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        realNum: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        suffix: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphConcatenate: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphConfidenceNorm: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        alpha: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        size: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        standardDev: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphConfidenceT: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        alpha: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        size: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        standardDev: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphConvert: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        fromUnit: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        toUnit: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCos: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCosh: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCot: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoth: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCountA: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCountBlank: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        range: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCountIf: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        criteria: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        range: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCountIfs: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoupDayBs: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        basis: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        frequency: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        maturity: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        settlement: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoupDays: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        basis: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        frequency: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        maturity: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        settlement: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoupDaysNc: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        basis: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        frequency: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        maturity: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        settlement: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoupNcd: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        basis: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        frequency: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        maturity: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        settlement: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoupNum: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        basis: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        frequency: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        maturity: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        settlement: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoupPcd: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        basis: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        frequency: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        maturity: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        settlement: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCsc: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCsch: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCumIPmt: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        endPeriod: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        nper: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        pv: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        rate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        startPeriod: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        type: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCumPrinc: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        endPeriod: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        nper: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        pv: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        rate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        startPeriod: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        type: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDate: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        day: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        month: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        year: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDatevalue: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        dateText: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDaverage: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        criteria: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        database: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        field: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDay: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        serialNumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDays: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        endDate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        startDate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDays360: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        endDate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        method: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        startDate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDb: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        cost: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        life: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        month: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        period: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        salvage: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDbcs: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        text: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDcount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        criteria: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        database: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        field: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDcountA: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        criteria: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        database: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        field: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDdb: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        cost: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        factor: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        life: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        period: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        salvage: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDec2Bin: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        places: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDec2Hex: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        places: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDec2Oct: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        places: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDecimal: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        radix: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDegrees: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        angle: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDelta: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number1: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        number2: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDevSq: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDget: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        criteria: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        database: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        field: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDisc: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        basis: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        maturity: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        pr: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        redemption: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        settlement: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDmax: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        criteria: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        database: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        field: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDmin: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        criteria: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        database: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        field: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDollar: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        decimals: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDollarDe: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        fraction: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        fractionalDollar: z
          .union([MicrosoftGraphJsonSchema, z.object({}).nullable()])
          .exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDollarFr: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        decimalDollar: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        fraction: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDproduct: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        criteria: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        database: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        field: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDstDev: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        criteria: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        database: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        field: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDstDevP: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        criteria: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        database: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        field: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDsum: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        criteria: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        database: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        field: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDuration: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        basis: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        coupon: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        frequency: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        maturity: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        settlement: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        yld: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDvar: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        criteria: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        database: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        field: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDvarP: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        criteria: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        database: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        field: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphEcmaCeiling: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        significance: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphEdate: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        months: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        startDate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphEffect: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        nominalRate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        npery: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphEoMonth: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        months: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        startDate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphErf: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        lowerLimit: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        upperLimit: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphErfC: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphErfCPrecise: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        X: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphErfPrecise: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        X: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphErrorType: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        errorVal: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphEven: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphExact: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        text1: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        text2: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphExp: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphExponDist: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        cumulative: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        lambda: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFDist: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        cumulative: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        degFreedom1: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        degFreedom2: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFDistRT: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        degFreedom1: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        degFreedom2: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFInv: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        degFreedom1: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        degFreedom2: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        probability: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFInvRT: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        degFreedom1: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        degFreedom2: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        probability: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFact: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFactDouble: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFalse: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string() }))
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFind: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        findText: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        startNum: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        withinText: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFindB: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        findText: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        startNum: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        withinText: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFisher: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFisherInv: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        y: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFixed: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        decimals: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        noCommas: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFloorMath: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        mode: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        significance: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFloorPrecise: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        significance: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFv: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        nper: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        pmt: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        pv: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        rate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        type: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFvschedule: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        principal: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        schedule: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGamma: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGammaLn: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGammaLnPrecise: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGammaDist: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        alpha: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        beta: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        cumulative: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGammaInv: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        alpha: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        beta: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        probability: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGauss: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGcd: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGeStep: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        step: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGeoMean: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHarMean: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHex2Bin: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        places: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHex2Dec: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHex2Oct: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        places: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHlookup: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        lookupValue: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        rangeLookup: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        rowIndexNum: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        tableArray: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHour: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        serialNumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHypGeomDist: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        cumulative: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        numberPop: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        numberSample: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        populationS: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        sampleS: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHyperlink: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        friendlyName: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        linkLocation: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIf: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        logicalTest: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        valueIfFalse: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        valueIfTrue: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImAbs: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        inumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImArgument: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        inumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImConjugate: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        inumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImCos: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        inumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImCosh: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        inumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImCot: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        inumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImCsc: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        inumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImCsch: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        inumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImDiv: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        inumber1: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        inumber2: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImExp: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        inumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImLn: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        inumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImLog10: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        inumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImLog2: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        inumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImPower: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        inumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImProduct: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImReal: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        inumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSec: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        inumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSech: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        inumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSin: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        inumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSinh: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        inumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSqrt: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        inumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSub: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        inumber1: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        inumber2: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSum: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImTan: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        inumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImaginary: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        inumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphInt: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIntRate: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        basis: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        investment: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        maturity: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        redemption: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        settlement: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIpmt: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        fv: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        nper: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        per: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        pv: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        rate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        type: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIrr: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        guess: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsErr: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        value: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsError: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        value: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsEven: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsFormula: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        reference: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsLogical: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        value: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsNA: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        value: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsNonText: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        value: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsNumber: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        value: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsOdd: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsText: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        value: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsoWeekNum: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        date: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsoCeiling: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        significance: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIspmt: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        nper: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        per: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        pv: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        rate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsref: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        value: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphKurt: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLarge: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        array: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        k: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLcm: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLeft: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        numChars: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        text: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLeftb: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        numBytes: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        text: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLen: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        text: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLenb: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        text: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLn: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLog: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        base: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLog10: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLogNormDist: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        cumulative: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        mean: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        standardDev: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLogNormInv: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        mean: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        probability: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        standardDev: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLookup: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        lookupValue: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        lookupVector: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        resultVector: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLower: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        text: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMatch: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        lookupArray: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        lookupValue: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        matchType: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMax: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMaxA: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMduration: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        basis: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        coupon: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        frequency: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        maturity: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        settlement: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        yld: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMedian: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMid: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        numChars: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        startNum: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        text: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMidb: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        numBytes: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        startNum: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        text: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMin: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMinA: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMinute: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        serialNumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMirr: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        financeRate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        reinvestRate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMod: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        divisor: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMonth: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        serialNumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMround: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        multiple: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMultiNomial: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphN: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        value: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNa: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string() }))
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNegBinomDist: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        cumulative: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        numberF: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        numberS: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        probabilityS: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNetworkDays: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        endDate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        holidays: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        startDate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNetworkDaysIntl: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        endDate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        holidays: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        startDate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        weekend: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNominal: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        effectRate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        npery: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNormDist: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        cumulative: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        mean: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        standardDev: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNormInv: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        mean: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        probability: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        standardDev: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNormSDist: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        cumulative: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        z: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNormSInv: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        probability: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNot: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        logical: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNow: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string() }))
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNper: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        fv: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        pmt: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        pv: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        rate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        type: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNpv: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        rate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNumberValue: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        decimalSeparator: z
          .union([MicrosoftGraphJsonSchema, z.object({}).nullable()])
          .exactOptional(),
        groupSeparator: z
          .union([MicrosoftGraphJsonSchema, z.object({}).nullable()])
          .exactOptional(),
        text: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOct2Bin: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        places: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOct2Dec: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOct2Hex: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        places: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOdd: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOddFPrice: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        basis: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        firstCoupon: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        frequency: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        issue: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        maturity: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        rate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        redemption: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        settlement: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        yld: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOddFYield: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        basis: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        firstCoupon: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        frequency: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        issue: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        maturity: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        pr: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        rate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        redemption: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        settlement: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOddLPrice: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        basis: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        frequency: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        lastInterest: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        maturity: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        rate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        redemption: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        settlement: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        yld: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOddLYield: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        basis: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        frequency: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        lastInterest: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        maturity: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        pr: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        rate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        redemption: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        settlement: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOr: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPduration: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        fv: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        pv: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        rate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPercentRankExc: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        array: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        significance: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPercentRankInc: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        array: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        significance: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPercentileExc: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        array: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        k: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPercentileInc: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        array: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        k: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPermut: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        numberChosen: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPermutationa: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        numberChosen: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPhi: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPi: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string() }))
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPmt: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        fv: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        nper: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        pv: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        rate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        type: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPoissonDist: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        cumulative: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        mean: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPower: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        power: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPpmt: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        fv: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        nper: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        per: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        pv: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        rate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        type: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPrice: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        basis: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        frequency: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        maturity: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        rate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        redemption: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        settlement: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        yld: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPriceDisc: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        basis: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        discount: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        maturity: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        redemption: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        settlement: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPriceMat: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        basis: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        issue: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        maturity: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        rate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        settlement: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        yld: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphProduct: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphProper: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        text: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPv: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        fv: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        nper: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        pmt: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        rate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        type: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphQuartileExc: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        array: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        quart: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphQuartileInc: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        array: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        quart: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphQuotient: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        denominator: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        numerator: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRadians: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        angle: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRand: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string() }))
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRandBetween: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        bottom: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        top: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRankAvg: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        order: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        ref: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRankEq: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        order: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        ref: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRate: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        fv: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        guess: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        nper: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        pmt: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        pv: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        type: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphReceived: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        basis: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        discount: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        investment: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        maturity: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        settlement: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphReplace: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        newText: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        numChars: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        oldText: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        startNum: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphReplaceB: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        newText: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        numBytes: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        oldText: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        startNum: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRept: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        numberTimes: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        text: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRight: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        numChars: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        text: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRightb: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        numBytes: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        text: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRoman: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        form: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRound: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        numDigits: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRoundDown: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        numDigits: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRoundUp: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        numDigits: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRows: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        array: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRri: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        fv: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        nper: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        pv: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSec: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSech: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSecond: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        serialNumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSeriesSum: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        coefficients: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        m: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        n: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSheet: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        value: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSheets: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        reference: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSign: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSin: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSinh: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSkew: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSkewP: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSln: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        cost: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        life: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        salvage: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSmall: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        array: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        k: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSqrt: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSqrtPi: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphStDevA: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphStDevPA: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphStDevP: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphStDevS: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphStandardize: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        mean: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        standardDev: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSubstitute: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        instanceNum: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        newText: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        oldText: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        text: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSubtotal: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        functionNum: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSum: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSumIf: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        criteria: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        range: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        sumRange: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSumIfs: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        sumRange: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSumSq: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSyd: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        cost: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        life: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        per: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        salvage: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphT: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        value: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTDist: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        cumulative: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        degFreedom: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTDist2T: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        degFreedom: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTDistRT: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        degFreedom: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTInv: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        degFreedom: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        probability: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTInv2T: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        degFreedom: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        probability: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTan: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTanh: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTbillEq: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        discount: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        maturity: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        settlement: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTbillPrice: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        discount: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        maturity: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        settlement: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTbillYield: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        maturity: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        pr: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        settlement: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphText: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        formatText: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        value: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTime: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        hour: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        minute: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        second: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTimevalue: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        timeText: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphToday: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string() }))
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTrim: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        text: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTrimMean: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        array: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        percent: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTrue: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string() }))
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTrunc: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        numDigits: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphType: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        value: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphUnichar: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphUnicode: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        text: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphUpper: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        text: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphUsdollar: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        decimals: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        number: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphValue: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        text: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphVarA: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphVarPA: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphVarP: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphVarS: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphVdb: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        cost: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        endPeriod: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        factor: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        life: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        noSwitch: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        salvage: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        startPeriod: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphVlookup: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        colIndexNum: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        lookupValue: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        rangeLookup: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        tableArray: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphWeekNum: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        returnType: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        serialNumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphWeekday: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        returnType: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        serialNumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphWeibullDist: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        alpha: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        beta: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        cumulative: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphWorkDay: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        days: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        holidays: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        startDate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphWorkDayIntl: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        days: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        holidays: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        startDate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        weekend: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphXirr: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        dates: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        guess: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphXnpv: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        dates: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        rate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphXor: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphYear: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        serialNumber: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphYearFrac: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        basis: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        endDate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        startDate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphYield: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        basis: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        frequency: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        maturity: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        pr: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        rate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        redemption: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        settlement: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphYieldDisc: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        basis: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        maturity: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        pr: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        redemption: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        settlement: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphYieldMat: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        basis: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        issue: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        maturity: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        pr: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        rate: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        settlement: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphZTest: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        array: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        sigma: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        x: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookFunctionResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookMicrosoftGraphCloseSession: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookMicrosoftGraphCreateSession: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        persistChanges: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookSessionInfoSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookMicrosoftGraphRefreshSession: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookMicrosoftGraphSessionInfoResourceKeyKey: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string(), key: z.string() }))
    .output(z.union([MicrosoftGraphWorkbookSessionInfoSchema, z.object({}).nullable()]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookMicrosoftGraphTableRowOperationResultKeyKey: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string(), key: z.string() }))
    .output(z.union([MicrosoftGraphWorkbookTableRowSchema, z.object({}).nullable()]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookNames: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'comment',
              'comment desc',
              'name',
              'name desc',
              'scope',
              'scope desc',
              'type',
              'type desc',
              'value',
              'value desc',
              'visible',
              'visible desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum(['id', 'comment', 'name', 'scope', 'type', 'value', 'visible', 'worksheet']),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'worksheet']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWorkbookNamedItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookNames: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        body: MicrosoftGraphWorkbookNamedItemSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookNamedItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookNamesCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookNamesMicrosoftGraphAdd: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        comment: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        reference: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookNamedItemSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookNamesMicrosoftGraphAddFormulaLocal: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        comment: z.string().nullable().exactOptional(),
        formula: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookNamedItemSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookNamesWorkbookNamedItemId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookNamedItem-id': z.string(),
        $select: z
          .array(
            z.enum(['id', 'comment', 'name', 'scope', 'type', 'value', 'visible', 'worksheet']),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'worksheet']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWorkbookNamedItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookNamesWorkbookNamedItemId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookNamedItem-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookNamesWorkbookNamedItemId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookNamedItem-id': z.string(),
        body: MicrosoftGraphWorkbookNamedItemSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookNamedItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookNamesWorkbookNamedItemIdMicrosoftGraphRange: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookNamedItem-id': z.string(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookRangeSchema, z.object({}).nullable()]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookNamesWorkbookNamedItemIdWorksheet: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookNamedItem-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'name',
              'position',
              'visibility',
              'charts',
              'names',
              'pivotTables',
              'protection',
              'tables',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'charts', 'names', 'pivotTables', 'protection', 'tables']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWorkbookWorksheetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookOperations: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $search: z.string().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'error',
              'error desc',
              'resourceLocation',
              'resourceLocation desc',
              'status',
              'status desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'error', 'resourceLocation', 'status']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWorkbookOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookOperations: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        body: MicrosoftGraphWorkbookOperationSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookOperationsCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $search: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookOperationsWorkbookOperationId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookOperation-id': z.string(),
        $select: z
          .array(z.enum(['id', 'error', 'resourceLocation', 'status']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWorkbookOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookOperationsWorkbookOperationId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookOperation-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookOperationsWorkbookOperationId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookOperation-id': z.string(),
        body: MicrosoftGraphWorkbookOperationSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTables: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'highlightFirstColumn',
              'highlightFirstColumn desc',
              'highlightLastColumn',
              'highlightLastColumn desc',
              'legacyId',
              'legacyId desc',
              'name',
              'name desc',
              'showBandedColumns',
              'showBandedColumns desc',
              'showBandedRows',
              'showBandedRows desc',
              'showFilterButton',
              'showFilterButton desc',
              'showHeaders',
              'showHeaders desc',
              'showTotals',
              'showTotals desc',
              'style',
              'style desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'highlightFirstColumn',
              'highlightLastColumn',
              'legacyId',
              'name',
              'showBandedColumns',
              'showBandedRows',
              'showFilterButton',
              'showHeaders',
              'showTotals',
              'style',
              'columns',
              'rows',
              'sort',
              'worksheet',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'columns', 'rows', 'sort', 'worksheet']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWorkbookTableCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTables: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        body: MicrosoftGraphWorkbookTableSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookTableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesMicrosoftGraphAdd: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        address: z.string().nullable().exactOptional(),
        hasHeaders: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookTableSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesMicrosoftGraphCount: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string() }))
    .output(z.object({ value: z.int32().min(-2147483648).max(2147483647).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesMicrosoftGraphItemAtIndexIndex: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        index: z.int32().min(-2147483648).max(2147483647),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookTableSchema, z.object({}).nullable()]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookTable-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'highlightFirstColumn',
              'highlightLastColumn',
              'legacyId',
              'name',
              'showBandedColumns',
              'showBandedRows',
              'showFilterButton',
              'showHeaders',
              'showTotals',
              'style',
              'columns',
              'rows',
              'sort',
              'worksheet',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'columns', 'rows', 'sort', 'worksheet']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWorkbookTableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookTable-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookTable-id': z.string(),
        body: MicrosoftGraphWorkbookTableSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookTableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumns: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookTable-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'index',
              'index desc',
              'name',
              'name desc',
              'values',
              'values desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'index', 'name', 'values', 'filter']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'filter']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWorkbookTableColumnCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumns: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookTable-id': z.string(),
        body: MicrosoftGraphWorkbookTableColumnSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookTableColumnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookTable-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsMicrosoftGraphAdd:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
          index: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
          name: z.string().nullable().exactOptional(),
          values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookTableColumnSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsMicrosoftGraphCount:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
        }),
      )
      .output(z.object({ value: z.int32().min(-2147483648).max(2147483647).exactOptional() }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsMicrosoftGraphItemAtIndexIndex:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
          index: z.int32().min(-2147483648).max(2147483647),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookTableColumnSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          $select: z
            .array(z.enum(['id', 'index', 'name', 'values', 'filter']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'filter']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookTableColumnSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          body: MicrosoftGraphWorkbookTableColumnSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookTableColumnSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilter:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          $select: z
            .array(z.enum(['id', 'criteria']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookFilterSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilter:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilter:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          body: MicrosoftGraphWorkbookFilterSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookFilterSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApply:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          criteria: z
            .union([MicrosoftGraphWorkbookFilterCriteriaSchema, z.object({}).nullable()])
            .exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyBottomItemsFilter:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          count: z.int32().min(-2147483648).max(2147483647).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyBottomPercentFilter:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          percent: z.int32().min(-2147483648).max(2147483647).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyCellColorFilter:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          color: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyCustomFilter:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          criteria1: z.string().nullable().exactOptional(),
          criteria2: z.string().nullable().exactOptional(),
          oper: z.string().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyDynamicFilter:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          criteria: z.string().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyFontColorFilter:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          color: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyIconFilter:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          icon: z
            .union([MicrosoftGraphWorkbookIconSchema, z.object({}).nullable()])
            .exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyTopItemsFilter:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          count: z.int32().min(-2147483648).max(2147483647).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyTopPercentFilter:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          percent: z.int32().min(-2147483648).max(2147483647).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyValuesFilter:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphClear:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphDataBodyRange:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookRangeSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphHeaderRowRange:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookRangeSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphRange:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookRangeSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphTotalRowRange:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookRangeSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphClearFilters:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphConvertToRange:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookRangeSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphDataBodyRange:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookRangeSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphHeaderRowRange:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookRangeSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphRange: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookTable-id': z.string(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookRangeSchema, z.object({}).nullable()]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphReapplyFilters:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphTotalRowRange:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookRangeSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRows: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookTable-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'index', 'index desc', 'values', 'values desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'index', 'values']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWorkbookTableRowCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRows: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookTable-id': z.string(),
        body: MicrosoftGraphWorkbookTableRowSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookTableRowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookTable-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsMicrosoftGraphAdd: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookTable-id': z.string(),
        index: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
        values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookTableRowSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsMicrosoftGraphCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookTable-id': z.string(),
      }),
    )
    .output(z.object({ value: z.int32().min(-2147483648).max(2147483647).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsMicrosoftGraphItemAtIndexIndex:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
          index: z.int32().min(-2147483648).max(2147483647),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookTableRowSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsWorkbookTableRowId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookTable-id': z.string(),
        'workbookTableRow-id': z.string(),
        $select: z
          .array(z.enum(['id', 'index', 'values']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWorkbookTableRowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsWorkbookTableRowId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableRow-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsWorkbookTableRowId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookTable-id': z.string(),
        'workbookTableRow-id': z.string(),
        body: MicrosoftGraphWorkbookTableRowSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookTableRowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsWorkbookTableRowIdMicrosoftGraphRange:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableRow-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookRangeSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdSort: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookTable-id': z.string(),
        $select: z
          .array(z.enum(['id', 'fields', 'matchCase', 'method']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWorkbookTableSortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdSort: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookTable-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdSort: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookTable-id': z.string(),
        body: MicrosoftGraphWorkbookTableSortSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookTableSortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdSortMicrosoftGraphApply: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookTable-id': z.string(),
        fields: z
          .array(z.union([MicrosoftGraphWorkbookSortFieldSchema, z.object({}).nullable()]))
          .exactOptional(),
        matchCase: z.boolean().default(false).exactOptional(),
        method: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdSortMicrosoftGraphClear: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookTable-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdSortMicrosoftGraphReapply:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookTable-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdWorksheet: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookTable-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'name',
              'position',
              'visibility',
              'charts',
              'names',
              'pivotTables',
              'protection',
              'tables',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'charts', 'names', 'pivotTables', 'protection', 'tables']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWorkbookWorksheetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheets: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'name',
              'name desc',
              'position',
              'position desc',
              'visibility',
              'visibility desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'name',
              'position',
              'visibility',
              'charts',
              'names',
              'pivotTables',
              'protection',
              'tables',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'charts', 'names', 'pivotTables', 'protection', 'tables']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWorkbookWorksheetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheets: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        body: MicrosoftGraphWorkbookWorksheetSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookWorksheetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsMicrosoftGraphAdd: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        name: z.string().nullable().exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphWorkbookWorksheetSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookWorksheet-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'name',
              'position',
              'visibility',
              'charts',
              'names',
              'pivotTables',
              'protection',
              'tables',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'charts', 'names', 'pivotTables', 'protection', 'tables']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWorkbookWorksheetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookWorksheet-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookWorksheet-id': z.string(),
        body: MicrosoftGraphWorkbookWorksheetSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookWorksheetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdCharts: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookWorksheet-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'height',
              'height desc',
              'left',
              'left desc',
              'name',
              'name desc',
              'top',
              'top desc',
              'width',
              'width desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'height',
              'left',
              'name',
              'top',
              'width',
              'axes',
              'dataLabels',
              'format',
              'legend',
              'series',
              'title',
              'worksheet',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum(['*', 'axes', 'dataLabels', 'format', 'legend', 'series', 'title', 'worksheet']),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWorkbookChartCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdCharts: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookWorksheet-id': z.string(),
        body: MicrosoftGraphWorkbookChartSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookChartSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookWorksheet-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsMicrosoftGraphAdd:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          seriesBy: z.string().exactOptional(),
          sourceData: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
          type: z.string().exactOptional(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookChartSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsMicrosoftGraphCount:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
        }),
      )
      .output(z.object({ value: z.int32().min(-2147483648).max(2147483647).exactOptional() }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsMicrosoftGraphItemNameName:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          name: z.string().nullable(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookChartSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsMicrosoftGraphItemAtIndexIndex:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          index: z.int32().min(-2147483648).max(2147483647),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookChartSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'height',
                'left',
                'name',
                'top',
                'width',
                'axes',
                'dataLabels',
                'format',
                'legend',
                'series',
                'title',
                'worksheet',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
                '*',
                'axes',
                'dataLabels',
                'format',
                'legend',
                'series',
                'title',
                'worksheet',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxes:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'categoryAxis', 'seriesAxis', 'valueAxis']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'categoryAxis', 'seriesAxis', 'valueAxis']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxes:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxes:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartAxesSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxesSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxis:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'majorUnit',
                'maximum',
                'minimum',
                'minorUnit',
                'format',
                'majorGridlines',
                'minorGridlines',
                'title',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'format', 'majorGridlines', 'minorGridlines', 'title']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxis:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxis:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartAxisSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'font', 'line']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'font', 'line']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartAxisFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartFontSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'color']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartLineFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlines:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'visible', 'format']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'format']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlines:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlines:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartGridlinesSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlinesFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'line']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'line']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlinesFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlinesFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartGridlinesFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'color']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartLineFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlinesFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlines:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'visible', 'format']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'format']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlines:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlines:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartGridlinesSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlinesFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'line']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'line']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlinesFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlinesFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartGridlinesFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'color']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartLineFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlinesFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitle:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'text', 'visible', 'format']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'format']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitle:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitle:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartAxisTitleSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitleFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'font']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'font']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitleFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitleFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartAxisTitleFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitleFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitleFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitleFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartFontSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxis:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'majorUnit',
                'maximum',
                'minimum',
                'minorUnit',
                'format',
                'majorGridlines',
                'minorGridlines',
                'title',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'format', 'majorGridlines', 'minorGridlines', 'title']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxis:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxis:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartAxisSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'font', 'line']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'font', 'line']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartAxisFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartFontSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'color']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartLineFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlines:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'visible', 'format']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'format']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlines:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlines:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartGridlinesSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlinesFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'line']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'line']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlinesFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlinesFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartGridlinesFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'color']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartLineFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlinesFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlines:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'visible', 'format']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'format']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlines:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlines:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartGridlinesSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlinesFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'line']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'line']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlinesFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlinesFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartGridlinesFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'color']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartLineFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlinesFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitle:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'text', 'visible', 'format']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'format']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitle:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitle:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartAxisTitleSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitleFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'font']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'font']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitleFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitleFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartAxisTitleFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitleFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitleFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitleFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartFontSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxis:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'majorUnit',
                'maximum',
                'minimum',
                'minorUnit',
                'format',
                'majorGridlines',
                'minorGridlines',
                'title',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'format', 'majorGridlines', 'minorGridlines', 'title']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxis:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxis:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartAxisSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'font', 'line']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'font', 'line']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartAxisFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartFontSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'color']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartLineFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlines:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'visible', 'format']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'format']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlines:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlines:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartGridlinesSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlinesFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'line']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'line']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlinesFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlinesFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartGridlinesFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'color']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartLineFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlinesFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlines:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'visible', 'format']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'format']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlines:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlines:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartGridlinesSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlinesFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'line']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'line']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlinesFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlinesFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartGridlinesFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'color']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartLineFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlinesFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitle:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'text', 'visible', 'format']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'format']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitle:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitle:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartAxisTitleSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitleFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'font']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'font']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitleFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitleFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartAxisTitleFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitleFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitleFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitleFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartFontSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabels:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'position',
                'separator',
                'showBubbleSize',
                'showCategoryName',
                'showLegendKey',
                'showPercentage',
                'showSeriesName',
                'showValue',
                'format',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'format']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartDataLabelsSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabels:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabels:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartDataLabelsSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartDataLabelsSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'fill', 'font']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'fill', 'font']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartDataLabelFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartDataLabelFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartDataLabelFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFill:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.literal('id'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFill:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFill:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartFillSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFillMicrosoftGraphClear:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFillMicrosoftGraphSetSolidColor:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          color: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartFontSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'fill', 'font']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'fill', 'font']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAreaFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartAreaFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAreaFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFill:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.literal('id'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFill:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFill:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartFillSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFillMicrosoftGraphClear:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFillMicrosoftGraphSetSolidColor:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          color: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartFontSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegend:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'overlay', 'position', 'visible', 'format']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'format']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLegendSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegend:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegend:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartLegendSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartLegendSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'fill', 'font']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'fill', 'font']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLegendFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartLegendFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartLegendFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFill:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.literal('id'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFill:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFill:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartFillSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFillMicrosoftGraphClear:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFillMicrosoftGraphSetSolidColor:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          color: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartFontSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdMicrosoftGraphImage:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .output(z.object({ value: z.string().nullable().exactOptional() }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdMicrosoftGraphImageWidthWidth:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          width: z.int32().min(-2147483648).max(2147483647),
        }),
      )
      .output(z.object({ value: z.string().nullable().exactOptional() }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdMicrosoftGraphImageWidthWidthHeightHeight:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          width: z.int32().min(-2147483648).max(2147483647),
          height: z.int32().min(-2147483648).max(2147483647),
        }),
      )
      .output(z.object({ value: z.string().nullable().exactOptional() }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdMicrosoftGraphImageWidthWidthHeightHeightFittingModeFittingMode:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          width: z.int32().min(-2147483648).max(2147483647),
          height: z.int32().min(-2147483648).max(2147483647),
          fittingMode: z.string(),
        }),
      )
      .output(z.object({ value: z.string().nullable().exactOptional() }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdMicrosoftGraphSetData:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          seriesBy: z.string().exactOptional(),
          sourceData: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdMicrosoftGraphSetPosition:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          endCell: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
          startCell: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeries:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(z.enum(['id', 'id desc', 'name', 'name desc']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.enum(['id', 'name', 'format', 'points']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'format', 'points']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartSeriesCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeries:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartSeriesSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartSeriesSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesCount:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesMicrosoftGraphCount:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .output(z.object({ value: z.int32().min(-2147483648).max(2147483647).exactOptional() }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesMicrosoftGraphItemAtIndexIndex:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          index: z.int32().min(-2147483648).max(2147483647),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookChartSeriesSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
          $select: z
            .array(z.enum(['id', 'name', 'format', 'points']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'format', 'points']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartSeriesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
          body: MicrosoftGraphWorkbookChartSeriesSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartSeriesSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
          $select: z
            .array(z.enum(['id', 'fill', 'line']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'fill', 'line']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartSeriesFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
          body: MicrosoftGraphWorkbookChartSeriesFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartSeriesFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatFill:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
          $select: z
            .array(z.literal('id'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatFill:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatFill:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
          body: MicrosoftGraphWorkbookChartFillSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatFillMicrosoftGraphClear:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatFillMicrosoftGraphSetSolidColor:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
          color: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
          $select: z
            .array(z.enum(['id', 'color']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatLine:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
          body: MicrosoftGraphWorkbookChartLineFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPoints:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(z.enum(['id', 'id desc', 'value', 'value desc']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.enum(['id', 'value', 'format']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'format']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartPointCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPoints:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
          body: MicrosoftGraphWorkbookChartPointSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartPointSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsCount:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsMicrosoftGraphCount:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
        }),
      )
      .output(z.object({ value: z.int32().min(-2147483648).max(2147483647).exactOptional() }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsMicrosoftGraphItemAtIndexIndex:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
          index: z.int32().min(-2147483648).max(2147483647),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookChartPointSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
          'workbookChartPoint-id': z.string(),
          $select: z
            .array(z.enum(['id', 'value', 'format']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'format']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartPointSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
          'workbookChartPoint-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
          'workbookChartPoint-id': z.string(),
          body: MicrosoftGraphWorkbookChartPointSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartPointSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
          'workbookChartPoint-id': z.string(),
          $select: z
            .array(z.enum(['id', 'fill']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'fill']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartPointFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
          'workbookChartPoint-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
          'workbookChartPoint-id': z.string(),
          body: MicrosoftGraphWorkbookChartPointFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartPointFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormatFill:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
          'workbookChartPoint-id': z.string(),
          $select: z
            .array(z.literal('id'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormatFill:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
          'workbookChartPoint-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormatFill:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
          'workbookChartPoint-id': z.string(),
          body: MicrosoftGraphWorkbookChartFillSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormatFillMicrosoftGraphClear:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
          'workbookChartPoint-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormatFillMicrosoftGraphSetSolidColor:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          'workbookChartSeries-id': z.string(),
          'workbookChartPoint-id': z.string(),
          color: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitle:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'overlay', 'text', 'visible', 'format']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'format']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartTitleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitle:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitle:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartTitleSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartTitleSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'fill', 'font']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'fill', 'font']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartTitleFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormat:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartTitleFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartTitleFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFill:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.literal('id'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFill:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFill:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartFillSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFillMicrosoftGraphClear:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFillMicrosoftGraphSetSolidColor:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          color: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(z.enum(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFont:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          body: MicrosoftGraphWorkbookChartFontSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdWorksheet:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookChart-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'name',
                'position',
                'visibility',
                'charts',
                'names',
                'pivotTables',
                'protection',
                'tables',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'charts', 'names', 'pivotTables', 'protection', 'tables']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookWorksheetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdMicrosoftGraphCellRowRowColumnColumn:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          row: z.int32().min(-2147483648).max(2147483647),
          column: z.int32().min(-2147483648).max(2147483647),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookRangeSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdMicrosoftGraphRange:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookRangeSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdMicrosoftGraphRangeAddressAddress:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          address: z.string().nullable(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookRangeSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdMicrosoftGraphUsedRange:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookRangeSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdMicrosoftGraphUsedRangeValuesOnlyValuesOnly:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          valuesOnly: z.boolean().default(false),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookRangeSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNames: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookWorksheet-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'comment',
              'comment desc',
              'name',
              'name desc',
              'scope',
              'scope desc',
              'type',
              'type desc',
              'value',
              'value desc',
              'visible',
              'visible desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum(['id', 'comment', 'name', 'scope', 'type', 'value', 'visible', 'worksheet']),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'worksheet']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWorkbookNamedItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNames: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookWorksheet-id': z.string(),
        body: MicrosoftGraphWorkbookNamedItemSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookNamedItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookWorksheet-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesMicrosoftGraphAdd:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          comment: z.string().nullable().exactOptional(),
          name: z.string().nullable().exactOptional(),
          reference: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookNamedItemSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesMicrosoftGraphAddFormulaLocal:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          comment: z.string().nullable().exactOptional(),
          formula: z.string().nullable().exactOptional(),
          name: z.string().nullable().exactOptional(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookNamedItemSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesWorkbookNamedItemId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookNamedItem-id': z.string(),
          $select: z
            .array(
              z.enum(['id', 'comment', 'name', 'scope', 'type', 'value', 'visible', 'worksheet']),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'worksheet']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookNamedItemSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesWorkbookNamedItemId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookNamedItem-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesWorkbookNamedItemId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookNamedItem-id': z.string(),
          body: MicrosoftGraphWorkbookNamedItemSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookNamedItemSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesWorkbookNamedItemIdMicrosoftGraphRange:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookNamedItem-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookRangeSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesWorkbookNamedItemIdWorksheet:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookNamedItem-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'name',
                'position',
                'visibility',
                'charts',
                'names',
                'pivotTables',
                'protection',
                'tables',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'charts', 'names', 'pivotTables', 'protection', 'tables']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookWorksheetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTables: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookWorksheet-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'name', 'name desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'name', 'worksheet']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'worksheet']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWorkbookPivotTableCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTables: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookWorksheet-id': z.string(),
        body: MicrosoftGraphWorkbookPivotTableSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookPivotTableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTablesCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookWorksheet-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTablesMicrosoftGraphRefreshAll:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTablesWorkbookPivotTableId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookPivotTable-id': z.string(),
          $select: z
            .array(z.enum(['id', 'name', 'worksheet']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'worksheet']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookPivotTableSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTablesWorkbookPivotTableId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookPivotTable-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTablesWorkbookPivotTableId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookPivotTable-id': z.string(),
          body: MicrosoftGraphWorkbookPivotTableSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookPivotTableSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTablesWorkbookPivotTableIdMicrosoftGraphRefresh:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookPivotTable-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTablesWorkbookPivotTableIdWorksheet:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookPivotTable-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'name',
                'position',
                'visibility',
                'charts',
                'names',
                'pivotTables',
                'protection',
                'tables',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'charts', 'names', 'pivotTables', 'protection', 'tables']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookWorksheetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdProtection: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookWorksheet-id': z.string(),
        $select: z
          .array(z.enum(['id', 'options', 'protected']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWorkbookWorksheetProtectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdProtection: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookWorksheet-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdProtection: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookWorksheet-id': z.string(),
        body: MicrosoftGraphWorkbookWorksheetProtectionSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookWorksheetProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdProtectionMicrosoftGraphProtect:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          options: z
            .union([
              MicrosoftGraphWorkbookWorksheetProtectionOptionsSchema,
              z.object({}).nullable(),
            ])
            .exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdProtectionMicrosoftGraphUnprotect:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTables: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookWorksheet-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'highlightFirstColumn',
              'highlightFirstColumn desc',
              'highlightLastColumn',
              'highlightLastColumn desc',
              'legacyId',
              'legacyId desc',
              'name',
              'name desc',
              'showBandedColumns',
              'showBandedColumns desc',
              'showBandedRows',
              'showBandedRows desc',
              'showFilterButton',
              'showFilterButton desc',
              'showHeaders',
              'showHeaders desc',
              'showTotals',
              'showTotals desc',
              'style',
              'style desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'highlightFirstColumn',
              'highlightLastColumn',
              'legacyId',
              'name',
              'showBandedColumns',
              'showBandedRows',
              'showFilterButton',
              'showHeaders',
              'showTotals',
              'style',
              'columns',
              'rows',
              'sort',
              'worksheet',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'columns', 'rows', 'sort', 'worksheet']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWorkbookTableCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTables: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookWorksheet-id': z.string(),
        body: MicrosoftGraphWorkbookTableSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookTableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        'workbookWorksheet-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesMicrosoftGraphAdd:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          address: z.string().nullable().exactOptional(),
          hasHeaders: z.boolean().default(false).exactOptional(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookTableSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesMicrosoftGraphCount:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
        }),
      )
      .output(z.object({ value: z.int32().min(-2147483648).max(2147483647).exactOptional() }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesMicrosoftGraphItemAtIndexIndex:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          index: z.int32().min(-2147483648).max(2147483647),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookTableSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'highlightFirstColumn',
                'highlightLastColumn',
                'legacyId',
                'name',
                'showBandedColumns',
                'showBandedRows',
                'showFilterButton',
                'showHeaders',
                'showTotals',
                'style',
                'columns',
                'rows',
                'sort',
                'worksheet',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'columns', 'rows', 'sort', 'worksheet']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookTableSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          body: MicrosoftGraphWorkbookTableSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookTableSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumns:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'index',
                'index desc',
                'name',
                'name desc',
                'values',
                'values desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.enum(['id', 'index', 'name', 'values', 'filter']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'filter']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookTableColumnCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumns:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          body: MicrosoftGraphWorkbookTableColumnSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookTableColumnSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsCount:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsMicrosoftGraphAdd:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          index: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
          name: z.string().nullable().exactOptional(),
          values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookTableColumnSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsMicrosoftGraphCount:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
        }),
      )
      .output(z.object({ value: z.int32().min(-2147483648).max(2147483647).exactOptional() }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsMicrosoftGraphItemAtIndexIndex:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          index: z.int32().min(-2147483648).max(2147483647),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookTableColumnSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          $select: z
            .array(z.enum(['id', 'index', 'name', 'values', 'filter']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'filter']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookTableColumnSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          body: MicrosoftGraphWorkbookTableColumnSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookTableColumnSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilter:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          $select: z
            .array(z.enum(['id', 'criteria']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookFilterSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilter:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilter:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          body: MicrosoftGraphWorkbookFilterSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookFilterSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApply:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          criteria: z
            .union([MicrosoftGraphWorkbookFilterCriteriaSchema, z.object({}).nullable()])
            .exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyBottomItemsFilter:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          count: z.int32().min(-2147483648).max(2147483647).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyBottomPercentFilter:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          percent: z.int32().min(-2147483648).max(2147483647).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyCellColorFilter:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          color: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyCustomFilter:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          criteria1: z.string().nullable().exactOptional(),
          criteria2: z.string().nullable().exactOptional(),
          oper: z.string().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyDynamicFilter:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          criteria: z.string().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyFontColorFilter:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          color: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyIconFilter:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          icon: z
            .union([MicrosoftGraphWorkbookIconSchema, z.object({}).nullable()])
            .exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyTopItemsFilter:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          count: z.int32().min(-2147483648).max(2147483647).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyTopPercentFilter:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          percent: z.int32().min(-2147483648).max(2147483647).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyValuesFilter:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
          values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphClear:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphDataBodyRange:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookRangeSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphHeaderRowRange:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookRangeSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphRange:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookRangeSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphTotalRowRange:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableColumn-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookRangeSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphClearFilters:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphConvertToRange:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookRangeSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphDataBodyRange:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookRangeSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphHeaderRowRange:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookRangeSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphRange:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookRangeSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphReapplyFilters:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphTotalRowRange:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookRangeSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRows:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(z.enum(['id', 'id desc', 'index', 'index desc', 'values', 'values desc']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.enum(['id', 'index', 'values']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookTableRowCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRows:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          body: MicrosoftGraphWorkbookTableRowSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookTableRowSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsCount:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsMicrosoftGraphAdd:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          index: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
          values: z.union([MicrosoftGraphJsonSchema, z.object({}).nullable()]).exactOptional(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookTableRowSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsMicrosoftGraphCount:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
        }),
      )
      .output(z.object({ value: z.int32().min(-2147483648).max(2147483647).exactOptional() }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsMicrosoftGraphItemAtIndexIndex:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          index: z.int32().min(-2147483648).max(2147483647),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookTableRowSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsWorkbookTableRowId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableRow-id': z.string(),
          $select: z
            .array(z.enum(['id', 'index', 'values']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookTableRowSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsWorkbookTableRowId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableRow-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsWorkbookTableRowId:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableRow-id': z.string(),
          body: MicrosoftGraphWorkbookTableRowSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookTableRowSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsWorkbookTableRowIdMicrosoftGraphRange:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          'workbookTableRow-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphWorkbookRangeSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdSort:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          $select: z
            .array(z.enum(['id', 'fields', 'matchCase', 'method']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookTableSortSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdSort:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdSort:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          body: MicrosoftGraphWorkbookTableSortSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookTableSortSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdSortMicrosoftGraphApply:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          fields: z
            .array(z.union([MicrosoftGraphWorkbookSortFieldSchema, z.object({}).nullable()]))
            .exactOptional(),
          matchCase: z.boolean().default(false).exactOptional(),
          method: z.string().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdSortMicrosoftGraphClear:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdSortMicrosoftGraphReapply:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdWorksheet:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'driveItem-id': z.string(),
          'workbookWorksheet-id': z.string(),
          'workbookTable-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'name',
                'position',
                'visibility',
                'charts',
                'names',
                'pivotTables',
                'protection',
                'tables',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'charts', 'names', 'pivotTables', 'protection', 'tables']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWorkbookWorksheetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdList: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'displayName',
              'list',
              'sharepointIds',
              'system',
              'createdByUser',
              'lastModifiedByUser',
              'columns',
              'contentTypes',
              'drive',
              'items',
              'operations',
              'subscriptions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'createdByUser',
              'lastModifiedByUser',
              'columns',
              'contentTypes',
              'drive',
              'items',
              'operations',
              'subscriptions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdList: t.procedure.input(z.object({ 'drive-id': z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDrivesDriveIdList: t.procedure
    .input(z.object({ 'drive-id': z.string(), body: MicrosoftGraphListSchema }))
    .output(MicrosoftGraphListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListColumns: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'boolean',
              'boolean desc',
              'calculated',
              'calculated desc',
              'choice',
              'choice desc',
              'columnGroup',
              'columnGroup desc',
              'contentApprovalStatus',
              'contentApprovalStatus desc',
              'currency',
              'currency desc',
              'dateTime',
              'dateTime desc',
              'defaultValue',
              'defaultValue desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'enforceUniqueValues',
              'enforceUniqueValues desc',
              'geolocation',
              'geolocation desc',
              'hidden',
              'hidden desc',
              'hyperlinkOrPicture',
              'hyperlinkOrPicture desc',
              'indexed',
              'indexed desc',
              'isDeletable',
              'isDeletable desc',
              'isReorderable',
              'isReorderable desc',
              'isSealed',
              'isSealed desc',
              'lookup',
              'lookup desc',
              'name',
              'name desc',
              'number',
              'number desc',
              'personOrGroup',
              'personOrGroup desc',
              'propagateChanges',
              'propagateChanges desc',
              'readOnly',
              'readOnly desc',
              'required',
              'required desc',
              'sourceContentType',
              'sourceContentType desc',
              'term',
              'term desc',
              'text',
              'text desc',
              'thumbnail',
              'thumbnail desc',
              'type',
              'type desc',
              'validation',
              'validation desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'boolean',
              'calculated',
              'choice',
              'columnGroup',
              'contentApprovalStatus',
              'currency',
              'dateTime',
              'defaultValue',
              'description',
              'displayName',
              'enforceUniqueValues',
              'geolocation',
              'hidden',
              'hyperlinkOrPicture',
              'indexed',
              'isDeletable',
              'isReorderable',
              'isSealed',
              'lookup',
              'name',
              'number',
              'personOrGroup',
              'propagateChanges',
              'readOnly',
              'required',
              'sourceContentType',
              'term',
              'text',
              'thumbnail',
              'type',
              'validation',
              'sourceColumn',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'sourceColumn']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphColumnDefinitionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListColumns: t.procedure
    .input(z.object({ 'drive-id': z.string(), body: MicrosoftGraphColumnDefinitionSchema }))
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListColumnsCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListColumnsColumnDefinitionId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'columnDefinition-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'boolean',
              'calculated',
              'choice',
              'columnGroup',
              'contentApprovalStatus',
              'currency',
              'dateTime',
              'defaultValue',
              'description',
              'displayName',
              'enforceUniqueValues',
              'geolocation',
              'hidden',
              'hyperlinkOrPicture',
              'indexed',
              'isDeletable',
              'isReorderable',
              'isSealed',
              'lookup',
              'name',
              'number',
              'personOrGroup',
              'propagateChanges',
              'readOnly',
              'required',
              'sourceContentType',
              'term',
              'text',
              'thumbnail',
              'type',
              'validation',
              'sourceColumn',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'sourceColumn']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListColumnsColumnDefinitionId: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'columnDefinition-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListColumnsColumnDefinitionId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'columnDefinition-id': z.string(),
        body: MicrosoftGraphColumnDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListColumnsColumnDefinitionIdSourceColumn: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'columnDefinition-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'boolean',
              'calculated',
              'choice',
              'columnGroup',
              'contentApprovalStatus',
              'currency',
              'dateTime',
              'defaultValue',
              'description',
              'displayName',
              'enforceUniqueValues',
              'geolocation',
              'hidden',
              'hyperlinkOrPicture',
              'indexed',
              'isDeletable',
              'isReorderable',
              'isSealed',
              'lookup',
              'name',
              'number',
              'personOrGroup',
              'propagateChanges',
              'readOnly',
              'required',
              'sourceContentType',
              'term',
              'text',
              'thumbnail',
              'type',
              'validation',
              'sourceColumn',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'sourceColumn']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypes: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'associatedHubsUrls',
              'associatedHubsUrls desc',
              'description',
              'description desc',
              'documentSet',
              'documentSet desc',
              'documentTemplate',
              'documentTemplate desc',
              'group',
              'group desc',
              'hidden',
              'hidden desc',
              'inheritedFrom',
              'inheritedFrom desc',
              'isBuiltIn',
              'isBuiltIn desc',
              'name',
              'name desc',
              'order',
              'order desc',
              'parentId',
              'parentId desc',
              'propagateChanges',
              'propagateChanges desc',
              'readOnly',
              'readOnly desc',
              'sealed',
              'sealed desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'associatedHubsUrls',
              'description',
              'documentSet',
              'documentTemplate',
              'group',
              'hidden',
              'inheritedFrom',
              'isBuiltIn',
              'name',
              'order',
              'parentId',
              'propagateChanges',
              'readOnly',
              'sealed',
              'base',
              'baseTypes',
              'columnLinks',
              'columnPositions',
              'columns',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'base', 'baseTypes', 'columnLinks', 'columnPositions', 'columns']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphContentTypeCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypes: t.procedure
    .input(z.object({ 'drive-id': z.string(), body: MicrosoftGraphContentTypeSchema }))
    .output(MicrosoftGraphContentTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesMicrosoftGraphAddCopy: t.procedure
    .input(z.object({ 'drive-id': z.string(), contentType: z.string().exactOptional() }))
    .output(z.union([MicrosoftGraphContentTypeSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesMicrosoftGraphAddCopyFromContentTypeHub: t.procedure
    .input(z.object({ 'drive-id': z.string(), contentTypeId: z.string().exactOptional() }))
    .output(z.union([MicrosoftGraphContentTypeSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesMicrosoftGraphGetCompatibleHubContentTypes: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'associatedHubsUrls',
              'description',
              'documentSet',
              'documentTemplate',
              'group',
              'hidden',
              'inheritedFrom',
              'isBuiltIn',
              'name',
              'order',
              'parentId',
              'propagateChanges',
              'readOnly',
              'sealed',
              'base',
              'baseTypes',
              'columnLinks',
              'columnPositions',
              'columns',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'associatedHubsUrls',
              'associatedHubsUrls desc',
              'description',
              'description desc',
              'documentSet',
              'documentSet desc',
              'documentTemplate',
              'documentTemplate desc',
              'group',
              'group desc',
              'hidden',
              'hidden desc',
              'inheritedFrom',
              'inheritedFrom desc',
              'isBuiltIn',
              'isBuiltIn desc',
              'name',
              'name desc',
              'order',
              'order desc',
              'parentId',
              'parentId desc',
              'propagateChanges',
              'propagateChanges desc',
              'readOnly',
              'readOnly desc',
              'sealed',
              'sealed desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphContentTypeSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'contentType-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'associatedHubsUrls',
              'description',
              'documentSet',
              'documentTemplate',
              'group',
              'hidden',
              'inheritedFrom',
              'isBuiltIn',
              'name',
              'order',
              'parentId',
              'propagateChanges',
              'readOnly',
              'sealed',
              'base',
              'baseTypes',
              'columnLinks',
              'columnPositions',
              'columns',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'base', 'baseTypes', 'columnLinks', 'columnPositions', 'columns']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphContentTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListContentTypesContentTypeId: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'contentType-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListContentTypesContentTypeId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'contentType-id': z.string(),
        body: MicrosoftGraphContentTypeSchema,
      }),
    )
    .output(MicrosoftGraphContentTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdBase: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'contentType-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'associatedHubsUrls',
              'description',
              'documentSet',
              'documentTemplate',
              'group',
              'hidden',
              'inheritedFrom',
              'isBuiltIn',
              'name',
              'order',
              'parentId',
              'propagateChanges',
              'readOnly',
              'sealed',
              'base',
              'baseTypes',
              'columnLinks',
              'columnPositions',
              'columns',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'base', 'baseTypes', 'columnLinks', 'columnPositions', 'columns']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphContentTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdBaseTypes: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'contentType-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'associatedHubsUrls',
              'associatedHubsUrls desc',
              'description',
              'description desc',
              'documentSet',
              'documentSet desc',
              'documentTemplate',
              'documentTemplate desc',
              'group',
              'group desc',
              'hidden',
              'hidden desc',
              'inheritedFrom',
              'inheritedFrom desc',
              'isBuiltIn',
              'isBuiltIn desc',
              'name',
              'name desc',
              'order',
              'order desc',
              'parentId',
              'parentId desc',
              'propagateChanges',
              'propagateChanges desc',
              'readOnly',
              'readOnly desc',
              'sealed',
              'sealed desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'associatedHubsUrls',
              'description',
              'documentSet',
              'documentTemplate',
              'group',
              'hidden',
              'inheritedFrom',
              'isBuiltIn',
              'name',
              'order',
              'parentId',
              'propagateChanges',
              'readOnly',
              'sealed',
              'base',
              'baseTypes',
              'columnLinks',
              'columnPositions',
              'columns',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'base', 'baseTypes', 'columnLinks', 'columnPositions', 'columns']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphContentTypeCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdBaseTypesCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'contentType-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdBaseTypesContentTypeId1: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'contentType-id': z.string(),
        'contentType-id1': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'associatedHubsUrls',
              'description',
              'documentSet',
              'documentTemplate',
              'group',
              'hidden',
              'inheritedFrom',
              'isBuiltIn',
              'name',
              'order',
              'parentId',
              'propagateChanges',
              'readOnly',
              'sealed',
              'base',
              'baseTypes',
              'columnLinks',
              'columnPositions',
              'columns',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'base', 'baseTypes', 'columnLinks', 'columnPositions', 'columns']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphContentTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnLinks: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'contentType-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'name', 'name desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'name']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphColumnLinkCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesContentTypeIdColumnLinks: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'contentType-id': z.string(),
        body: MicrosoftGraphColumnLinkSchema,
      }),
    )
    .output(MicrosoftGraphColumnLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnLinksCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'contentType-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'contentType-id': z.string(),
        'columnLink-id': z.string(),
        $select: z
          .array(z.enum(['id', 'name']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphColumnLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'contentType-id': z.string(),
        'columnLink-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'contentType-id': z.string(),
        'columnLink-id': z.string(),
        body: MicrosoftGraphColumnLinkSchema,
      }),
    )
    .output(MicrosoftGraphColumnLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnPositions: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'contentType-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'boolean',
              'boolean desc',
              'calculated',
              'calculated desc',
              'choice',
              'choice desc',
              'columnGroup',
              'columnGroup desc',
              'contentApprovalStatus',
              'contentApprovalStatus desc',
              'currency',
              'currency desc',
              'dateTime',
              'dateTime desc',
              'defaultValue',
              'defaultValue desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'enforceUniqueValues',
              'enforceUniqueValues desc',
              'geolocation',
              'geolocation desc',
              'hidden',
              'hidden desc',
              'hyperlinkOrPicture',
              'hyperlinkOrPicture desc',
              'indexed',
              'indexed desc',
              'isDeletable',
              'isDeletable desc',
              'isReorderable',
              'isReorderable desc',
              'isSealed',
              'isSealed desc',
              'lookup',
              'lookup desc',
              'name',
              'name desc',
              'number',
              'number desc',
              'personOrGroup',
              'personOrGroup desc',
              'propagateChanges',
              'propagateChanges desc',
              'readOnly',
              'readOnly desc',
              'required',
              'required desc',
              'sourceContentType',
              'sourceContentType desc',
              'term',
              'term desc',
              'text',
              'text desc',
              'thumbnail',
              'thumbnail desc',
              'type',
              'type desc',
              'validation',
              'validation desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'boolean',
              'calculated',
              'choice',
              'columnGroup',
              'contentApprovalStatus',
              'currency',
              'dateTime',
              'defaultValue',
              'description',
              'displayName',
              'enforceUniqueValues',
              'geolocation',
              'hidden',
              'hyperlinkOrPicture',
              'indexed',
              'isDeletable',
              'isReorderable',
              'isSealed',
              'lookup',
              'name',
              'number',
              'personOrGroup',
              'propagateChanges',
              'readOnly',
              'required',
              'sourceContentType',
              'term',
              'text',
              'thumbnail',
              'type',
              'validation',
              'sourceColumn',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'sourceColumn']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphColumnDefinitionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnPositionsCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'contentType-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnPositionsColumnDefinitionId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'contentType-id': z.string(),
        'columnDefinition-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'boolean',
              'calculated',
              'choice',
              'columnGroup',
              'contentApprovalStatus',
              'currency',
              'dateTime',
              'defaultValue',
              'description',
              'displayName',
              'enforceUniqueValues',
              'geolocation',
              'hidden',
              'hyperlinkOrPicture',
              'indexed',
              'isDeletable',
              'isReorderable',
              'isSealed',
              'lookup',
              'name',
              'number',
              'personOrGroup',
              'propagateChanges',
              'readOnly',
              'required',
              'sourceContentType',
              'term',
              'text',
              'thumbnail',
              'type',
              'validation',
              'sourceColumn',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'sourceColumn']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumns: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'contentType-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'boolean',
              'boolean desc',
              'calculated',
              'calculated desc',
              'choice',
              'choice desc',
              'columnGroup',
              'columnGroup desc',
              'contentApprovalStatus',
              'contentApprovalStatus desc',
              'currency',
              'currency desc',
              'dateTime',
              'dateTime desc',
              'defaultValue',
              'defaultValue desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'enforceUniqueValues',
              'enforceUniqueValues desc',
              'geolocation',
              'geolocation desc',
              'hidden',
              'hidden desc',
              'hyperlinkOrPicture',
              'hyperlinkOrPicture desc',
              'indexed',
              'indexed desc',
              'isDeletable',
              'isDeletable desc',
              'isReorderable',
              'isReorderable desc',
              'isSealed',
              'isSealed desc',
              'lookup',
              'lookup desc',
              'name',
              'name desc',
              'number',
              'number desc',
              'personOrGroup',
              'personOrGroup desc',
              'propagateChanges',
              'propagateChanges desc',
              'readOnly',
              'readOnly desc',
              'required',
              'required desc',
              'sourceContentType',
              'sourceContentType desc',
              'term',
              'term desc',
              'text',
              'text desc',
              'thumbnail',
              'thumbnail desc',
              'type',
              'type desc',
              'validation',
              'validation desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'boolean',
              'calculated',
              'choice',
              'columnGroup',
              'contentApprovalStatus',
              'currency',
              'dateTime',
              'defaultValue',
              'description',
              'displayName',
              'enforceUniqueValues',
              'geolocation',
              'hidden',
              'hyperlinkOrPicture',
              'indexed',
              'isDeletable',
              'isReorderable',
              'isSealed',
              'lookup',
              'name',
              'number',
              'personOrGroup',
              'propagateChanges',
              'readOnly',
              'required',
              'sourceContentType',
              'term',
              'text',
              'thumbnail',
              'type',
              'validation',
              'sourceColumn',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'sourceColumn']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphColumnDefinitionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesContentTypeIdColumns: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'contentType-id': z.string(),
        body: MicrosoftGraphColumnDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnsCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'contentType-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'contentType-id': z.string(),
        'columnDefinition-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'boolean',
              'calculated',
              'choice',
              'columnGroup',
              'contentApprovalStatus',
              'currency',
              'dateTime',
              'defaultValue',
              'description',
              'displayName',
              'enforceUniqueValues',
              'geolocation',
              'hidden',
              'hyperlinkOrPicture',
              'indexed',
              'isDeletable',
              'isReorderable',
              'isSealed',
              'lookup',
              'name',
              'number',
              'personOrGroup',
              'propagateChanges',
              'readOnly',
              'required',
              'sourceContentType',
              'term',
              'text',
              'thumbnail',
              'type',
              'validation',
              'sourceColumn',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'sourceColumn']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'contentType-id': z.string(),
        'columnDefinition-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'contentType-id': z.string(),
        'columnDefinition-id': z.string(),
        body: MicrosoftGraphColumnDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnsColumnDefinitionIdSourceColumn: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'contentType-id': z.string(),
        'columnDefinition-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'boolean',
              'calculated',
              'choice',
              'columnGroup',
              'contentApprovalStatus',
              'currency',
              'dateTime',
              'defaultValue',
              'description',
              'displayName',
              'enforceUniqueValues',
              'geolocation',
              'hidden',
              'hyperlinkOrPicture',
              'indexed',
              'isDeletable',
              'isReorderable',
              'isSealed',
              'lookup',
              'name',
              'number',
              'personOrGroup',
              'propagateChanges',
              'readOnly',
              'required',
              'sourceContentType',
              'term',
              'text',
              'thumbnail',
              'type',
              'validation',
              'sourceColumn',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'sourceColumn']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesContentTypeIdMicrosoftGraphAssociateWithHubSites: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'contentType-id': z.string(),
        hubSiteUrls: z.array(z.string()).exactOptional(),
        propagateToExistingLists: z.boolean().nullable().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesContentTypeIdMicrosoftGraphCopyToDefaultContentLocation:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'contentType-id': z.string(),
          destinationFileName: z.string().nullable().exactOptional(),
          sourceFile: MicrosoftGraphItemReferenceSchema.exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdListContentTypesContentTypeIdMicrosoftGraphIsPublished: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'contentType-id': z.string() }))
    .output(z.object({ value: z.boolean().default(false).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesContentTypeIdMicrosoftGraphPublish: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'contentType-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesContentTypeIdMicrosoftGraphUnpublish: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'contentType-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListDrive: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'driveType',
              'owner',
              'quota',
              'sharePointIds',
              'system',
              'createdByUser',
              'lastModifiedByUser',
              'bundles',
              'following',
              'items',
              'list',
              'root',
              'special',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'createdByUser',
              'lastModifiedByUser',
              'bundles',
              'following',
              'items',
              'list',
              'root',
              'special',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDriveSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItems: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'eTag',
              'eTag desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'name',
              'name desc',
              'parentReference',
              'parentReference desc',
              'webUrl',
              'webUrl desc',
              'contentType',
              'contentType desc',
              'sharepointIds',
              'sharepointIds desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'contentType',
              'sharepointIds',
              'createdByUser',
              'lastModifiedByUser',
              'analytics',
              'documentSetVersions',
              'driveItem',
              'fields',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'createdByUser',
              'lastModifiedByUser',
              'analytics',
              'documentSetVersions',
              'driveItem',
              'fields',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphListItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListItems: t.procedure
    .input(z.object({ 'drive-id': z.string(), body: MicrosoftGraphListItemSchema }))
    .output(MicrosoftGraphListItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'listItem-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'contentType',
              'sharepointIds',
              'createdByUser',
              'lastModifiedByUser',
              'analytics',
              'documentSetVersions',
              'driveItem',
              'fields',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'createdByUser',
              'lastModifiedByUser',
              'analytics',
              'documentSetVersions',
              'driveItem',
              'fields',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphListItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListItemsListItemId: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'listItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListItemsListItemId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'listItem-id': z.string(),
        body: MicrosoftGraphListItemSchema,
      }),
    )
    .output(MicrosoftGraphListItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdAnalytics: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'listItem-id': z.string(),
        $select: z
          .array(z.enum(['id', 'allTime', 'itemActivityStats', 'lastSevenDays']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'allTime', 'itemActivityStats', 'lastSevenDays']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphItemAnalyticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdDocumentSetVersions: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'listItem-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'publication',
              'publication desc',
              'comment',
              'comment desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'items',
              'items desc',
              'shouldCaptureMinorVersion',
              'shouldCaptureMinorVersion desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'publication',
              'comment',
              'createdBy',
              'createdDateTime',
              'items',
              'shouldCaptureMinorVersion',
              'fields',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'fields']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDocumentSetVersionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListItemsListItemIdDocumentSetVersions: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'listItem-id': z.string(),
        body: MicrosoftGraphDocumentSetVersionSchema,
      }),
    )
    .output(MicrosoftGraphDocumentSetVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdDocumentSetVersionsCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'listItem-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'listItem-id': z.string(),
        'documentSetVersion-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'publication',
              'comment',
              'createdBy',
              'createdDateTime',
              'items',
              'shouldCaptureMinorVersion',
              'fields',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'fields']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDocumentSetVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'listItem-id': z.string(),
        'documentSetVersion-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'listItem-id': z.string(),
        'documentSetVersion-id': z.string(),
        body: MicrosoftGraphDocumentSetVersionSchema,
      }),
    )
    .output(MicrosoftGraphDocumentSetVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionIdMicrosoftGraphRestore:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'listItem-id': z.string(),
          'documentSetVersion-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdListItemsListItemIdDriveItem: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'listItem-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'audio',
              'bundle',
              'content',
              'cTag',
              'deleted',
              'file',
              'fileSystemInfo',
              'folder',
              'image',
              'location',
              'malware',
              'package',
              'pendingOperations',
              'photo',
              'publication',
              'remoteItem',
              'root',
              'searchResult',
              'shared',
              'sharepointIds',
              'size',
              'specialFolder',
              'video',
              'webDavUrl',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdDriveItemContent: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'listItem-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdListItemsListItemIdDriveItemContent: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'listItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdFields: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'listItem-id': z.string(),
        $select: z
          .array(z.literal('id'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphFieldValueSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListItemsListItemIdFields: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'listItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListItemsListItemIdFields: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'listItem-id': z.string(),
        body: MicrosoftGraphFieldValueSetSchema,
      }),
    )
    .output(MicrosoftGraphFieldValueSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdMicrosoftGraphGetActivitiesByInterval: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'listItem-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'access',
              'create',
              'delete',
              'edit',
              'endDateTime',
              'incompleteData',
              'isTrending',
              'move',
              'startDateTime',
              'activities',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'access',
              'access desc',
              'create',
              'create desc',
              'delete',
              'delete desc',
              'edit',
              'edit desc',
              'endDateTime',
              'endDateTime desc',
              'incompleteData',
              'incompleteData desc',
              'isTrending',
              'isTrending desc',
              'move',
              'move desc',
              'startDateTime',
              'startDateTime desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphItemActivityStatSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdMicrosoftGraphGetActivitiesByIntervalStartDateTimeStartDateTimeEndDateTimeEndDateTimeIntervalInterval:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'listItem-id': z.string(),
          startDateTime: z.string().nullable(),
          endDateTime: z.string().nullable(),
          interval: z.string().nullable(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'access',
                'create',
                'delete',
                'edit',
                'endDateTime',
                'incompleteData',
                'isTrending',
                'move',
                'startDateTime',
                'activities',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'access',
                'access desc',
                'create',
                'create desc',
                'delete',
                'delete desc',
                'edit',
                'edit desc',
                'endDateTime',
                'endDateTime desc',
                'incompleteData',
                'incompleteData desc',
                'isTrending',
                'isTrending desc',
                'move',
                'move desc',
                'startDateTime',
                'startDateTime desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(z.union([MicrosoftGraphItemActivityStatSchema, z.object({}).nullable()]))
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdListItemsListItemIdVersions: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'listItem-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'publication',
              'publication desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'lastModifiedBy', 'lastModifiedDateTime', 'publication', 'fields']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'fields']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphListItemVersionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListItemsListItemIdVersions: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'listItem-id': z.string(),
        body: MicrosoftGraphListItemVersionSchema,
      }),
    )
    .output(MicrosoftGraphListItemVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdVersionsCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'listItem-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdVersionsListItemVersionId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'listItem-id': z.string(),
        'listItemVersion-id': z.string(),
        $select: z
          .array(z.enum(['id', 'lastModifiedBy', 'lastModifiedDateTime', 'publication', 'fields']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'fields']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphListItemVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListItemsListItemIdVersionsListItemVersionId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'listItem-id': z.string(),
        'listItemVersion-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListItemsListItemIdVersionsListItemVersionId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'listItem-id': z.string(),
        'listItemVersion-id': z.string(),
        body: MicrosoftGraphListItemVersionSchema,
      }),
    )
    .output(MicrosoftGraphListItemVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdVersionsListItemVersionIdFields: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'listItem-id': z.string(),
        'listItemVersion-id': z.string(),
        $select: z
          .array(z.literal('id'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphFieldValueSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListItemsListItemIdVersionsListItemVersionIdFields: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'listItem-id': z.string(),
        'listItemVersion-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListItemsListItemIdVersionsListItemVersionIdFields: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'listItem-id': z.string(),
        'listItemVersion-id': z.string(),
        body: MicrosoftGraphFieldValueSetSchema,
      }),
    )
    .output(MicrosoftGraphFieldValueSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListItemsListItemIdVersionsListItemVersionIdMicrosoftGraphRestoreVersion:
    t.procedure
      .input(
        z.object({
          'drive-id': z.string(),
          'listItem-id': z.string(),
          'listItemVersion-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdListOperations: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdDateTime',
              'createdDateTime desc',
              'lastActionDateTime',
              'lastActionDateTime desc',
              'resourceLocation',
              'resourceLocation desc',
              'status',
              'status desc',
              'statusDetail',
              'statusDetail desc',
              'error',
              'error desc',
              'percentageComplete',
              'percentageComplete desc',
              'resourceId',
              'resourceId desc',
              'type',
              'type desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'lastActionDateTime',
              'resourceLocation',
              'status',
              'statusDetail',
              'error',
              'percentageComplete',
              'resourceId',
              'type',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphRichLongRunningOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListOperations: t.procedure
    .input(z.object({ 'drive-id': z.string(), body: MicrosoftGraphRichLongRunningOperationSchema }))
    .output(MicrosoftGraphRichLongRunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListOperationsCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListOperationsRichLongRunningOperationId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'richLongRunningOperation-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'lastActionDateTime',
              'resourceLocation',
              'status',
              'statusDetail',
              'error',
              'percentageComplete',
              'resourceId',
              'type',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphRichLongRunningOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListOperationsRichLongRunningOperationId: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'richLongRunningOperation-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListOperationsRichLongRunningOperationId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'richLongRunningOperation-id': z.string(),
        body: MicrosoftGraphRichLongRunningOperationSchema,
      }),
    )
    .output(MicrosoftGraphRichLongRunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListSubscriptions: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'applicationId',
              'applicationId desc',
              'changeType',
              'changeType desc',
              'clientState',
              'clientState desc',
              'creatorId',
              'creatorId desc',
              'encryptionCertificate',
              'encryptionCertificate desc',
              'encryptionCertificateId',
              'encryptionCertificateId desc',
              'expirationDateTime',
              'expirationDateTime desc',
              'includeResourceData',
              'includeResourceData desc',
              'latestSupportedTlsVersion',
              'latestSupportedTlsVersion desc',
              'lifecycleNotificationUrl',
              'lifecycleNotificationUrl desc',
              'notificationQueryOptions',
              'notificationQueryOptions desc',
              'notificationUrl',
              'notificationUrl desc',
              'notificationUrlAppId',
              'notificationUrlAppId desc',
              'resource',
              'resource desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'applicationId',
              'changeType',
              'clientState',
              'creatorId',
              'encryptionCertificate',
              'encryptionCertificateId',
              'expirationDateTime',
              'includeResourceData',
              'latestSupportedTlsVersion',
              'lifecycleNotificationUrl',
              'notificationQueryOptions',
              'notificationUrl',
              'notificationUrlAppId',
              'resource',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSubscriptionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListSubscriptions: t.procedure
    .input(z.object({ 'drive-id': z.string(), body: MicrosoftGraphSubscriptionSchema }))
    .output(MicrosoftGraphSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListSubscriptionsCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListSubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'subscription-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'applicationId',
              'changeType',
              'clientState',
              'creatorId',
              'encryptionCertificate',
              'encryptionCertificateId',
              'expirationDateTime',
              'includeResourceData',
              'latestSupportedTlsVersion',
              'lifecycleNotificationUrl',
              'notificationQueryOptions',
              'notificationUrl',
              'notificationUrlAppId',
              'resource',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListSubscriptionsSubscriptionId: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'subscription-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListSubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'subscription-id': z.string(),
        body: MicrosoftGraphSubscriptionSchema,
      }),
    )
    .output(MicrosoftGraphSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListSubscriptionsSubscriptionIdMicrosoftGraphReauthorize: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'subscription-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdMicrosoftGraphRecent: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'audio',
              'bundle',
              'content',
              'cTag',
              'deleted',
              'file',
              'fileSystemInfo',
              'folder',
              'image',
              'location',
              'malware',
              'package',
              'pendingOperations',
              'photo',
              'publication',
              'remoteItem',
              'root',
              'searchResult',
              'shared',
              'sharepointIds',
              'size',
              'specialFolder',
              'video',
              'webDavUrl',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'eTag',
              'eTag desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'name',
              'name desc',
              'parentReference',
              'parentReference desc',
              'webUrl',
              'webUrl desc',
              'audio',
              'audio desc',
              'bundle',
              'bundle desc',
              'content',
              'content desc',
              'cTag',
              'cTag desc',
              'deleted',
              'deleted desc',
              'file',
              'file desc',
              'fileSystemInfo',
              'fileSystemInfo desc',
              'folder',
              'folder desc',
              'image',
              'image desc',
              'location',
              'location desc',
              'malware',
              'malware desc',
              'package',
              'package desc',
              'pendingOperations',
              'pendingOperations desc',
              'photo',
              'photo desc',
              'publication',
              'publication desc',
              'remoteItem',
              'remoteItem desc',
              'root',
              'root desc',
              'searchResult',
              'searchResult desc',
              'shared',
              'shared desc',
              'sharepointIds',
              'sharepointIds desc',
              'size',
              'size desc',
              'specialFolder',
              'specialFolder desc',
              'video',
              'video desc',
              'webDavUrl',
              'webDavUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphDriveItemSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdMicrosoftGraphSearchQQ: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        q: z.string().nullable(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'audio',
              'bundle',
              'content',
              'cTag',
              'deleted',
              'file',
              'fileSystemInfo',
              'folder',
              'image',
              'location',
              'malware',
              'package',
              'pendingOperations',
              'photo',
              'publication',
              'remoteItem',
              'root',
              'searchResult',
              'shared',
              'sharepointIds',
              'size',
              'specialFolder',
              'video',
              'webDavUrl',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'eTag',
              'eTag desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'name',
              'name desc',
              'parentReference',
              'parentReference desc',
              'webUrl',
              'webUrl desc',
              'audio',
              'audio desc',
              'bundle',
              'bundle desc',
              'content',
              'content desc',
              'cTag',
              'cTag desc',
              'deleted',
              'deleted desc',
              'file',
              'file desc',
              'fileSystemInfo',
              'fileSystemInfo desc',
              'folder',
              'folder desc',
              'image',
              'image desc',
              'location',
              'location desc',
              'malware',
              'malware desc',
              'package',
              'package desc',
              'pendingOperations',
              'pendingOperations desc',
              'photo',
              'photo desc',
              'publication',
              'publication desc',
              'remoteItem',
              'remoteItem desc',
              'root',
              'root desc',
              'searchResult',
              'searchResult desc',
              'shared',
              'shared desc',
              'sharepointIds',
              'sharepointIds desc',
              'size',
              'size desc',
              'specialFolder',
              'specialFolder desc',
              'video',
              'video desc',
              'webDavUrl',
              'webDavUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphDriveItemSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdMicrosoftGraphSharedWithMe: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'audio',
              'bundle',
              'content',
              'cTag',
              'deleted',
              'file',
              'fileSystemInfo',
              'folder',
              'image',
              'location',
              'malware',
              'package',
              'pendingOperations',
              'photo',
              'publication',
              'remoteItem',
              'root',
              'searchResult',
              'shared',
              'sharepointIds',
              'size',
              'specialFolder',
              'video',
              'webDavUrl',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'eTag',
              'eTag desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'name',
              'name desc',
              'parentReference',
              'parentReference desc',
              'webUrl',
              'webUrl desc',
              'audio',
              'audio desc',
              'bundle',
              'bundle desc',
              'content',
              'content desc',
              'cTag',
              'cTag desc',
              'deleted',
              'deleted desc',
              'file',
              'file desc',
              'fileSystemInfo',
              'fileSystemInfo desc',
              'folder',
              'folder desc',
              'image',
              'image desc',
              'location',
              'location desc',
              'malware',
              'malware desc',
              'package',
              'package desc',
              'pendingOperations',
              'pendingOperations desc',
              'photo',
              'photo desc',
              'publication',
              'publication desc',
              'remoteItem',
              'remoteItem desc',
              'root',
              'root desc',
              'searchResult',
              'searchResult desc',
              'shared',
              'shared desc',
              'sharepointIds',
              'sharepointIds desc',
              'size',
              'size desc',
              'specialFolder',
              'specialFolder desc',
              'video',
              'video desc',
              'webDavUrl',
              'webDavUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphDriveItemSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdRoot: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'audio',
              'bundle',
              'content',
              'cTag',
              'deleted',
              'file',
              'fileSystemInfo',
              'folder',
              'image',
              'location',
              'malware',
              'package',
              'pendingOperations',
              'photo',
              'publication',
              'remoteItem',
              'root',
              'searchResult',
              'shared',
              'sharepointIds',
              'size',
              'specialFolder',
              'video',
              'webDavUrl',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdRootContent: t.procedure.input(z.object({ 'drive-id': z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putDrivesDriveIdRootContent: t.procedure
    .input(z.object({ 'drive-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdSpecial: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'eTag',
              'eTag desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'name',
              'name desc',
              'parentReference',
              'parentReference desc',
              'webUrl',
              'webUrl desc',
              'audio',
              'audio desc',
              'bundle',
              'bundle desc',
              'content',
              'content desc',
              'cTag',
              'cTag desc',
              'deleted',
              'deleted desc',
              'file',
              'file desc',
              'fileSystemInfo',
              'fileSystemInfo desc',
              'folder',
              'folder desc',
              'image',
              'image desc',
              'location',
              'location desc',
              'malware',
              'malware desc',
              'package',
              'package desc',
              'pendingOperations',
              'pendingOperations desc',
              'photo',
              'photo desc',
              'publication',
              'publication desc',
              'remoteItem',
              'remoteItem desc',
              'root',
              'root desc',
              'searchResult',
              'searchResult desc',
              'shared',
              'shared desc',
              'sharepointIds',
              'sharepointIds desc',
              'size',
              'size desc',
              'specialFolder',
              'specialFolder desc',
              'video',
              'video desc',
              'webDavUrl',
              'webDavUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'audio',
              'bundle',
              'content',
              'cTag',
              'deleted',
              'file',
              'fileSystemInfo',
              'folder',
              'image',
              'location',
              'malware',
              'package',
              'pendingOperations',
              'photo',
              'publication',
              'remoteItem',
              'root',
              'searchResult',
              'shared',
              'sharepointIds',
              'size',
              'specialFolder',
              'video',
              'webDavUrl',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDriveItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdSpecialCount: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdSpecialDriveItemId: t.procedure
    .input(
      z.object({
        'drive-id': z.string(),
        'driveItem-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'audio',
              'bundle',
              'content',
              'cTag',
              'deleted',
              'file',
              'fileSystemInfo',
              'folder',
              'image',
              'location',
              'malware',
              'package',
              'pendingOperations',
              'photo',
              'publication',
              'remoteItem',
              'root',
              'searchResult',
              'shared',
              'sharepointIds',
              'size',
              'specialFolder',
              'video',
              'webDavUrl',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdSpecialDriveItemIdContent: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdSpecialDriveItemIdContent: t.procedure
    .input(z.object({ 'drive-id': z.string(), 'driveItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
