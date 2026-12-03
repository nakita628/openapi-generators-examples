import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDriveSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveId: t.procedure.input(v.object({ 'drive-id': v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDrivesDriveId: t.procedure
    .input(v.object({ 'drive-id': v.string(), body: MicrosoftGraphDriveSchema }))
    .output(MicrosoftGraphDriveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdBundles: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDriveItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdBundlesCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdBundlesDriveItemId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdBundlesDriveItemIdContent: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdBundlesDriveItemIdContent: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdFollowing: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDriveItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdFollowingCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdFollowingDriveItemId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdFollowingDriveItemIdContent: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdFollowingDriveItemIdContent: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItems: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDriveItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItems: t.procedure
    .input(v.object({ 'drive-id': v.string(), body: MicrosoftGraphDriveItemSchema }))
    .output(MicrosoftGraphDriveItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemId: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        body: MicrosoftGraphDriveItemSchema,
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdAnalytics: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'allTime', 'itemActivityStats', 'lastSevenDays'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'allTime', 'itemActivityStats', 'lastSevenDays'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphItemAnalyticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdAnalytics: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdAnalytics: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        body: MicrosoftGraphItemAnalyticsSchema,
      }),
    )
    .output(MicrosoftGraphItemAnalyticsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsAllTime: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'activities'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphItemActivityStatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStats: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'activities'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphItemActivityStatCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStats: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        body: MicrosoftGraphItemActivityStatSchema,
      }),
    )
    .output(MicrosoftGraphItemActivityStatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'itemActivityStat-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'activities'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphItemActivityStatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'itemActivityStat-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'itemActivityStat-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'itemActivityStat-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'id desc',
                  'access',
                  'access desc',
                  'activityDateTime',
                  'activityDateTime desc',
                  'actor',
                  'actor desc',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'access', 'activityDateTime', 'actor', 'driveItem'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'driveItem'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphItemActivityCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivities:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'itemActivityStat-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'itemActivityStat-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivitiesItemActivityId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'itemActivityStat-id': v.string(),
          'itemActivity-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'access', 'activityDateTime', 'actor', 'driveItem'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'driveItem'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphItemActivitySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivitiesItemActivityId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'itemActivityStat-id': v.string(),
          'itemActivity-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivitiesItemActivityId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'itemActivityStat-id': v.string(),
          'itemActivity-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'itemActivityStat-id': v.string(),
          'itemActivity-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphDriveItemSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivitiesItemActivityIdDriveItemContent:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'itemActivityStat-id': v.string(),
          'itemActivity-id': v.string(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivitiesItemActivityIdDriveItemContent:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'itemActivityStat-id': v.string(),
          'itemActivity-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsLastSevenDays: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'activities'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphItemActivityStatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdChildren: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDriveItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdChildren: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        body: MicrosoftGraphDriveItemSchema,
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdChildrenCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdChildrenDriveItemId1: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'driveItem-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdChildrenDriveItemId1Content: t.procedure
    .input(
      v.object({ 'drive-id': v.string(), 'driveItem-id': v.string(), 'driveItem-id1': v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdItemsDriveItemIdChildrenDriveItemId1Content: t.procedure
    .input(
      v.object({ 'drive-id': v.string(), 'driveItem-id': v.string(), 'driveItem-id1': v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdContent: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdItemsDriveItemIdContent: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdListItem: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'createdByUser',
                'lastModifiedByUser',
                'analytics',
                'documentSetVersions',
                'driveItem',
                'fields',
                'versions',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphListItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphCheckin: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        checkInAs: v.optional(v.nullable(v.string())),
        comment: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphCheckout: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphCopy: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        name: v.optional(v.nullable(v.string())),
        parentReference: v.optional(
          v.union([MicrosoftGraphItemReferenceSchema, v.nullable(v.object({}))]),
        ),
      }),
    )
    .output(v.union([MicrosoftGraphDriveItemSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphCreateLink: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        expirationDateTime: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
              ),
            ),
          ),
        ),
        message: v.optional(v.nullable(v.string())),
        password: v.optional(v.nullable(v.string())),
        retainInheritedPermissions: v.optional(v.nullable(v.boolean()), false),
        scope: v.optional(v.nullable(v.string())),
        type: v.optional(v.string()),
      }),
    )
    .output(v.union([MicrosoftGraphPermissionSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphCreateUploadSession: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        item: v.optional(
          v.union([MicrosoftGraphDriveItemUploadablePropertiesSchema, v.nullable(v.object({}))]),
        ),
      }),
    )
    .output(v.union([MicrosoftGraphUploadSessionSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdMicrosoftGraphDelta: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        BaseDeltaFunctionResponseSchema,
        v.partial(
          v.object({
            value: v.array(v.union([MicrosoftGraphDriveItemSchema, v.nullable(v.object({}))])),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdMicrosoftGraphDeltaTokenToken: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        token: v.nullable(v.string()),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        BaseDeltaFunctionResponseSchema,
        v.partial(
          v.object({
            value: v.array(v.union([MicrosoftGraphDriveItemSchema, v.nullable(v.object({}))])),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphFollow: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string() }))
    .output(v.union([MicrosoftGraphDriveItemSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdMicrosoftGraphGetActivitiesByInterval: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(
          v.object({
            value: v.array(
              v.union([MicrosoftGraphItemActivityStatSchema, v.nullable(v.object({}))]),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdMicrosoftGraphGetActivitiesByIntervalStartDateTimeStartDateTimeEndDateTimeEndDateTimeIntervalInterval:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          startDateTime: v.nullable(v.string()),
          endDateTime: v.nullable(v.string()),
          interval: v.nullable(v.string()),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([MicrosoftGraphItemActivityStatSchema, v.nullable(v.object({}))]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphInvite: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        expirationDateTime: v.optional(v.nullable(v.string())),
        message: v.optional(v.nullable(v.string())),
        password: v.optional(v.nullable(v.string())),
        recipients: v.optional(v.array(MicrosoftGraphDriveRecipientSchema)),
        requireSignIn: v.optional(v.nullable(v.boolean()), false),
        retainInheritedPermissions: v.optional(v.nullable(v.boolean()), false),
        roles: v.optional(v.array(v.nullable(v.string()))),
        sendInvitation: v.optional(v.nullable(v.boolean()), false),
      }),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(
          v.object({
            value: v.array(v.union([MicrosoftGraphPermissionSchema, v.nullable(v.object({}))])),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphPreview: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        page: v.optional(v.nullable(v.string())),
        zoom: v.optional(v.nullable(v.union([v.number(), v.string(), ReferenceNumericSchema]))),
      }),
    )
    .output(v.union([MicrosoftGraphItemPreviewInfoSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphRestore: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        name: v.optional(v.nullable(v.string())),
        parentReference: v.optional(
          v.union([MicrosoftGraphItemReferenceSchema, v.nullable(v.object({}))]),
        ),
      }),
    )
    .output(v.union([MicrosoftGraphDriveItemSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdMicrosoftGraphSearchQQ: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        q: v.nullable(v.string()),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(
          v.object({
            value: v.array(v.union([MicrosoftGraphDriveItemSchema, v.nullable(v.object({}))])),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphUnfollow: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphValidatePermission: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        challengeToken: v.optional(v.nullable(v.string())),
        password: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdPermissions: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPermissionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdPermissions: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        body: MicrosoftGraphPermissionSchema,
      }),
    )
    .output(MicrosoftGraphPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdPermissionsCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdPermissionsPermissionId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'permission-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdPermissionsPermissionId: t.procedure
    .input(
      v.object({ 'drive-id': v.string(), 'driveItem-id': v.string(), 'permission-id': v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdPermissionsPermissionId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'permission-id': v.string(),
        body: MicrosoftGraphPermissionSchema,
      }),
    )
    .output(MicrosoftGraphPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdPermissionsPermissionIdMicrosoftGraphGrant: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'permission-id': v.string(),
        recipients: v.optional(
          v.array(v.union([MicrosoftGraphDriveRecipientSchema, v.nullable(v.object({}))])),
        ),
        roles: v.optional(v.array(v.nullable(v.string()))),
      }),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(
          v.object({
            value: v.array(v.union([MicrosoftGraphPermissionSchema, v.nullable(v.object({}))])),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdSubscriptions: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSubscriptionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdSubscriptions: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        body: MicrosoftGraphSubscriptionSchema,
      }),
    )
    .output(MicrosoftGraphSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdSubscriptionsCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdSubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'subscription-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdSubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'subscription-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdSubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'subscription-id': v.string(),
        body: MicrosoftGraphSubscriptionSchema,
      }),
    )
    .output(MicrosoftGraphSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdSubscriptionsSubscriptionIdMicrosoftGraphReauthorize: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'subscription-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdThumbnails: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'large', 'medium', 'small', 'source'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphThumbnailSetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdThumbnails: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        body: MicrosoftGraphThumbnailSetSchema,
      }),
    )
    .output(MicrosoftGraphThumbnailSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdThumbnailsCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdThumbnailsThumbnailSetId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'thumbnailSet-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'large', 'medium', 'small', 'source'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphThumbnailSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdThumbnailsThumbnailSetId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'thumbnailSet-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdThumbnailsThumbnailSetId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'thumbnailSet-id': v.string(),
        body: MicrosoftGraphThumbnailSetSchema,
      }),
    )
    .output(MicrosoftGraphThumbnailSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdVersions: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'publication',
                'content',
                'size',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDriveItemVersionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdVersions: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        body: MicrosoftGraphDriveItemVersionSchema,
      }),
    )
    .output(MicrosoftGraphDriveItemVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdVersionsCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdVersionsDriveItemVersionId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'driveItemVersion-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'publication',
                'content',
                'size',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDriveItemVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdVersionsDriveItemVersionId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'driveItemVersion-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdVersionsDriveItemVersionId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'driveItemVersion-id': v.string(),
        body: MicrosoftGraphDriveItemVersionSchema,
      }),
    )
    .output(MicrosoftGraphDriveItemVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdVersionsDriveItemVersionIdContent: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'driveItemVersion-id': v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdItemsDriveItemIdVersionsDriveItemVersionIdContent: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'driveItemVersion-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdVersionsDriveItemVersionIdMicrosoftGraphRestoreVersion:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'driveItemVersion-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbook: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'application',
                'comments',
                'functions',
                'names',
                'operations',
                'tables',
                'worksheets',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'application',
                'comments',
                'functions',
                'names',
                'operations',
                'tables',
                'worksheets',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbook: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbook: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        body: MicrosoftGraphWorkbookSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookApplication: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'calculationMode'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookApplication: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookApplication: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        body: MicrosoftGraphWorkbookApplicationSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookApplicationMicrosoftGraphCalculate: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        calculationType: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookComments: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'content',
                'content desc',
                'contentType',
                'contentType desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'content', 'contentType', 'replies'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'replies'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookCommentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookComments: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        body: MicrosoftGraphWorkbookCommentSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookCommentsCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookComment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'content', 'contentType', 'replies'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'replies'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookCommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookComment-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookComment-id': v.string(),
        body: MicrosoftGraphWorkbookCommentSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentIdReplies: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookComment-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'content',
                'content desc',
                'contentType',
                'contentType desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'content', 'contentType'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookCommentReplyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentIdReplies: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookComment-id': v.string(),
        body: MicrosoftGraphWorkbookCommentReplySchema,
      }),
    )
    .output(MicrosoftGraphWorkbookCommentReplySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentIdRepliesCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookComment-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentIdRepliesWorkbookCommentReplyId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookComment-id': v.string(),
          'workbookCommentReply-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'content', 'contentType'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookCommentReplySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentIdRepliesWorkbookCommentReplyId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookComment-id': v.string(),
          'workbookCommentReply-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentIdRepliesWorkbookCommentReplyId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookComment-id': v.string(),
          'workbookCommentReply-id': v.string(),
          body: MicrosoftGraphWorkbookCommentReplySchema,
        }),
      )
      .output(MicrosoftGraphWorkbookCommentReplySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookFunctions: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.literal('id')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookFunctionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookFunctions: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookFunctions: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        body: MicrosoftGraphWorkbookFunctionsSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookFunctionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAbs: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAccrInt: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        basis: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        calcMethod: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        firstInterest: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        frequency: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        issue: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        par: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        rate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        settlement: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAccrIntM: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        basis: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        issue: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        par: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        rate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        settlement: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAcos: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAcosh: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAcot: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAcoth: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAmorDegrc: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        basis: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        cost: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        datePurchased: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        firstPeriod: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        period: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        rate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        salvage: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAmorLinc: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        basis: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        cost: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        datePurchased: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        firstPeriod: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        period: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        rate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        salvage: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAnd: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphArabic: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        text: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAreas: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        reference: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAsc: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        text: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAsin: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAsinh: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAtan: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAtan2: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        xNum: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        yNum: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAtanh: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAveDev: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAverage: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAverageA: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAverageIf: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        averageRange: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        criteria: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        range: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAverageIfs: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        averageRange: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBahtText: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBase: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        minLength: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        radix: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBesselI: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        n: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBesselJ: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        n: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBesselK: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        n: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBesselY: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        n: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBetaDist: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        A: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        B: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        alpha: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        beta: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        cumulative: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBetaInv: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        A: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        B: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        alpha: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        beta: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        probability: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBin2Dec: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBin2Hex: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        places: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBin2Oct: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        places: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBinomDist: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        cumulative: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        numberS: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        probabilityS: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        trials: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBinomDistRange: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        numberS: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        numberS2: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        probabilityS: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        trials: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBinomInv: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        alpha: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        probabilityS: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        trials: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBitand: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number1: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        number2: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBitlshift: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        shiftAmount: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBitor: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number1: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        number2: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBitrshift: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        shiftAmount: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBitxor: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number1: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        number2: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCeilingMath: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        mode: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        significance: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCeilingPrecise: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        significance: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphChar: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphChiSqDist: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        cumulative: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        degFreedom: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphChiSqDistRT: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        degFreedom: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphChiSqInv: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        degFreedom: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        probability: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphChiSqInvRT: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        degFreedom: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        probability: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphChoose: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        indexNum: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphClean: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        text: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCode: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        text: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphColumns: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        array: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCombin: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        numberChosen: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCombina: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        numberChosen: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphComplex: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        iNum: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        realNum: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        suffix: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphConcatenate: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphConfidenceNorm: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        alpha: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        size: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        standardDev: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphConfidenceT: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        alpha: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        size: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        standardDev: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphConvert: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        fromUnit: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        toUnit: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCos: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCosh: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCot: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoth: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCountA: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCountBlank: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        range: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCountIf: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        criteria: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        range: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCountIfs: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoupDayBs: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        basis: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        frequency: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        maturity: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        settlement: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoupDays: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        basis: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        frequency: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        maturity: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        settlement: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoupDaysNc: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        basis: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        frequency: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        maturity: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        settlement: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoupNcd: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        basis: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        frequency: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        maturity: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        settlement: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoupNum: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        basis: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        frequency: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        maturity: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        settlement: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoupPcd: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        basis: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        frequency: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        maturity: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        settlement: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCsc: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCsch: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCumIPmt: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        endPeriod: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        nper: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        pv: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        rate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        startPeriod: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        type: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCumPrinc: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        endPeriod: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        nper: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        pv: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        rate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        startPeriod: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        type: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDate: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        day: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        month: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        year: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDatevalue: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        dateText: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDaverage: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        criteria: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        database: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        field: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDay: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        serialNumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDays: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        endDate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        startDate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDays360: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        endDate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        method: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        startDate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDb: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        cost: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        life: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        month: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        period: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        salvage: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDbcs: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        text: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDcount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        criteria: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        database: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        field: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDcountA: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        criteria: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        database: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        field: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDdb: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        cost: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        factor: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        life: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        period: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        salvage: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDec2Bin: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        places: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDec2Hex: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        places: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDec2Oct: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        places: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDecimal: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        radix: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDegrees: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        angle: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDelta: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number1: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        number2: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDevSq: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDget: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        criteria: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        database: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        field: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDisc: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        basis: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        maturity: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        pr: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        redemption: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        settlement: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDmax: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        criteria: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        database: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        field: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDmin: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        criteria: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        database: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        field: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDollar: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        decimals: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDollarDe: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        fraction: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        fractionalDollar: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDollarFr: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        decimalDollar: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        fraction: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDproduct: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        criteria: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        database: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        field: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDstDev: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        criteria: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        database: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        field: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDstDevP: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        criteria: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        database: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        field: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDsum: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        criteria: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        database: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        field: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDuration: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        basis: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        coupon: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        frequency: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        maturity: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        settlement: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        yld: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDvar: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        criteria: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        database: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        field: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDvarP: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        criteria: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        database: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        field: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphEcmaCeiling: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        significance: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphEdate: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        months: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        startDate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphEffect: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        nominalRate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        npery: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphEoMonth: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        months: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        startDate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphErf: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        lowerLimit: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        upperLimit: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphErfC: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphErfCPrecise: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        X: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphErfPrecise: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        X: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphErrorType: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        errorVal: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphEven: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphExact: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        text1: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        text2: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphExp: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphExponDist: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        cumulative: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        lambda: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFDist: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        cumulative: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        degFreedom1: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        degFreedom2: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFDistRT: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        degFreedom1: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        degFreedom2: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFInv: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        degFreedom1: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        degFreedom2: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        probability: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFInvRT: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        degFreedom1: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        degFreedom2: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        probability: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFact: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFactDouble: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFalse: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string() }))
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFind: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        findText: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        startNum: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        withinText: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFindB: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        findText: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        startNum: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        withinText: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFisher: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFisherInv: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        y: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFixed: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        decimals: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        noCommas: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFloorMath: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        mode: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        significance: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFloorPrecise: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        significance: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFv: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        nper: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        pmt: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        pv: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        rate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        type: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFvschedule: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        principal: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        schedule: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGamma: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGammaLn: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGammaLnPrecise: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGammaDist: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        alpha: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        beta: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        cumulative: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGammaInv: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        alpha: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        beta: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        probability: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGauss: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGcd: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGeStep: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        step: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGeoMean: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHarMean: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHex2Bin: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        places: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHex2Dec: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHex2Oct: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        places: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHlookup: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        lookupValue: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        rangeLookup: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        rowIndexNum: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        tableArray: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHour: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        serialNumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHypGeomDist: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        cumulative: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        numberPop: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        numberSample: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        populationS: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        sampleS: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHyperlink: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        friendlyName: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        linkLocation: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIf: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        logicalTest: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        valueIfFalse: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        valueIfTrue: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImAbs: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        inumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImArgument: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        inumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImConjugate: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        inumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImCos: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        inumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImCosh: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        inumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImCot: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        inumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImCsc: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        inumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImCsch: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        inumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImDiv: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        inumber1: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        inumber2: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImExp: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        inumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImLn: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        inumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImLog10: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        inumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImLog2: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        inumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImPower: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        inumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImProduct: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImReal: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        inumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSec: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        inumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSech: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        inumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSin: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        inumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSinh: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        inumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSqrt: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        inumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSub: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        inumber1: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        inumber2: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSum: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImTan: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        inumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImaginary: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        inumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphInt: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIntRate: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        basis: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        investment: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        maturity: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        redemption: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        settlement: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIpmt: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        fv: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        nper: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        per: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        pv: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        rate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        type: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIrr: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        guess: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsErr: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        value: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsError: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        value: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsEven: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsFormula: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        reference: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsLogical: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        value: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsNA: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        value: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsNonText: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        value: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsNumber: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        value: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsOdd: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsText: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        value: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsoWeekNum: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        date: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsoCeiling: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        significance: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIspmt: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        nper: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        per: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        pv: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        rate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsref: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        value: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphKurt: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLarge: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        array: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        k: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLcm: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLeft: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        numChars: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        text: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLeftb: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        numBytes: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        text: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLen: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        text: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLenb: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        text: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLn: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLog: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        base: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLog10: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLogNormDist: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        cumulative: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        mean: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        standardDev: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLogNormInv: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        mean: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        probability: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        standardDev: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLookup: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        lookupValue: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        lookupVector: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        resultVector: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLower: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        text: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMatch: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        lookupArray: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        lookupValue: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        matchType: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMax: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMaxA: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMduration: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        basis: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        coupon: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        frequency: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        maturity: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        settlement: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        yld: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMedian: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMid: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        numChars: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        startNum: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        text: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMidb: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        numBytes: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        startNum: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        text: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMin: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMinA: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMinute: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        serialNumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMirr: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        financeRate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        reinvestRate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMod: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        divisor: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMonth: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        serialNumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMround: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        multiple: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMultiNomial: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphN: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        value: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNa: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string() }))
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNegBinomDist: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        cumulative: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        numberF: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        numberS: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        probabilityS: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNetworkDays: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        endDate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        holidays: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        startDate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNetworkDaysIntl: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        endDate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        holidays: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        startDate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        weekend: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNominal: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        effectRate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        npery: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNormDist: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        cumulative: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        mean: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        standardDev: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNormInv: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        mean: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        probability: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        standardDev: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNormSDist: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        cumulative: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        z: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNormSInv: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        probability: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNot: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        logical: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNow: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string() }))
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNper: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        fv: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        pmt: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        pv: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        rate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        type: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNpv: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        rate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNumberValue: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        decimalSeparator: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        groupSeparator: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        text: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOct2Bin: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        places: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOct2Dec: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOct2Hex: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        places: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOdd: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOddFPrice: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        basis: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        firstCoupon: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        frequency: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        issue: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        maturity: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        rate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        redemption: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        settlement: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        yld: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOddFYield: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        basis: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        firstCoupon: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        frequency: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        issue: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        maturity: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        pr: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        rate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        redemption: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        settlement: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOddLPrice: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        basis: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        frequency: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        lastInterest: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        maturity: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        rate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        redemption: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        settlement: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        yld: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOddLYield: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        basis: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        frequency: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        lastInterest: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        maturity: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        pr: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        rate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        redemption: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        settlement: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOr: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPduration: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        fv: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        pv: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        rate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPercentRankExc: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        array: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        significance: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPercentRankInc: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        array: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        significance: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPercentileExc: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        array: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        k: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPercentileInc: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        array: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        k: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPermut: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        numberChosen: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPermutationa: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        numberChosen: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPhi: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPi: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string() }))
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPmt: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        fv: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        nper: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        pv: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        rate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        type: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPoissonDist: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        cumulative: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        mean: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPower: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        power: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPpmt: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        fv: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        nper: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        per: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        pv: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        rate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        type: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPrice: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        basis: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        frequency: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        maturity: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        rate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        redemption: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        settlement: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        yld: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPriceDisc: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        basis: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        discount: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        maturity: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        redemption: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        settlement: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPriceMat: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        basis: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        issue: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        maturity: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        rate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        settlement: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        yld: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphProduct: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphProper: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        text: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPv: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        fv: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        nper: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        pmt: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        rate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        type: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphQuartileExc: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        array: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        quart: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphQuartileInc: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        array: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        quart: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphQuotient: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        denominator: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        numerator: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRadians: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        angle: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRand: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string() }))
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRandBetween: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        bottom: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        top: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRankAvg: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        order: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        ref: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRankEq: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        order: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        ref: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRate: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        fv: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        guess: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        nper: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        pmt: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        pv: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        type: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphReceived: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        basis: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        discount: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        investment: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        maturity: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        settlement: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphReplace: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        newText: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        numChars: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        oldText: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        startNum: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphReplaceB: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        newText: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        numBytes: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        oldText: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        startNum: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRept: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        numberTimes: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        text: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRight: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        numChars: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        text: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRightb: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        numBytes: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        text: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRoman: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        form: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRound: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        numDigits: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRoundDown: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        numDigits: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRoundUp: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        numDigits: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRows: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        array: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRri: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        fv: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        nper: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        pv: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSec: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSech: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSecond: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        serialNumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSeriesSum: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        coefficients: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        m: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        n: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSheet: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        value: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSheets: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        reference: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSign: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSin: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSinh: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSkew: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSkewP: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSln: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        cost: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        life: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        salvage: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSmall: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        array: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        k: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSqrt: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSqrtPi: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphStDevA: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphStDevPA: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphStDevP: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphStDevS: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphStandardize: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        mean: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        standardDev: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSubstitute: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        instanceNum: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        newText: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        oldText: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        text: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSubtotal: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        functionNum: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSum: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSumIf: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        criteria: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        range: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        sumRange: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSumIfs: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        sumRange: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSumSq: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSyd: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        cost: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        life: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        per: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        salvage: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphT: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        value: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTDist: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        cumulative: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        degFreedom: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTDist2T: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        degFreedom: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTDistRT: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        degFreedom: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTInv: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        degFreedom: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        probability: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTInv2T: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        degFreedom: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        probability: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTan: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTanh: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTbillEq: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        discount: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        maturity: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        settlement: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTbillPrice: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        discount: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        maturity: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        settlement: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTbillYield: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        maturity: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        pr: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        settlement: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphText: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        formatText: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        value: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTime: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        hour: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        minute: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        second: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTimevalue: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        timeText: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphToday: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string() }))
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTrim: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        text: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTrimMean: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        array: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        percent: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTrue: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string() }))
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTrunc: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        numDigits: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphType: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        value: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphUnichar: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphUnicode: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        text: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphUpper: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        text: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphUsdollar: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        decimals: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        number: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphValue: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        text: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphVarA: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphVarPA: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphVarP: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphVarS: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphVdb: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        cost: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        endPeriod: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        factor: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        life: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        noSwitch: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        salvage: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        startPeriod: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphVlookup: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        colIndexNum: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        lookupValue: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        rangeLookup: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        tableArray: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphWeekNum: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        returnType: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        serialNumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphWeekday: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        returnType: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        serialNumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphWeibullDist: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        alpha: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        beta: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        cumulative: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphWorkDay: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        days: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        holidays: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        startDate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphWorkDayIntl: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        days: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        holidays: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        startDate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        weekend: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphXirr: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        dates: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        guess: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphXnpv: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        dates: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        rate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphXor: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphYear: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        serialNumber: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphYearFrac: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        basis: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        endDate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        startDate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphYield: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        basis: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        frequency: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        maturity: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        pr: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        rate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        redemption: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        settlement: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphYieldDisc: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        basis: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        maturity: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        pr: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        redemption: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        settlement: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphYieldMat: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        basis: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        issue: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        maturity: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        pr: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        rate: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        settlement: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphZTest: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        array: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        sigma: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        x: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookFunctionResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookMicrosoftGraphCloseSession: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookMicrosoftGraphCreateSession: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        persistChanges: v.optional(v.boolean(), false),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookSessionInfoSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookMicrosoftGraphRefreshSession: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookMicrosoftGraphSessionInfoResourceKeyKey: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string(), key: v.string() }))
    .output(v.union([MicrosoftGraphWorkbookSessionInfoSchema, v.nullable(v.object({}))]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookMicrosoftGraphTableRowOperationResultKeyKey: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string(), key: v.string() }))
    .output(v.union([MicrosoftGraphWorkbookTableRowSchema, v.nullable(v.object({}))]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookNames: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'comment',
                'name',
                'scope',
                'type',
                'value',
                'visible',
                'worksheet',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'worksheet'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookNamedItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookNames: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        body: MicrosoftGraphWorkbookNamedItemSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookNamedItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookNamesCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookNamesMicrosoftGraphAdd: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        comment: v.optional(v.nullable(v.string())),
        name: v.optional(v.nullable(v.string())),
        reference: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookNamedItemSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookNamesMicrosoftGraphAddFormulaLocal: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        comment: v.optional(v.nullable(v.string())),
        formula: v.optional(v.nullable(v.string())),
        name: v.optional(v.nullable(v.string())),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookNamedItemSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookNamesWorkbookNamedItemId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookNamedItem-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'comment',
                'name',
                'scope',
                'type',
                'value',
                'visible',
                'worksheet',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'worksheet'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookNamedItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookNamesWorkbookNamedItemId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookNamedItem-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookNamesWorkbookNamedItemId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookNamedItem-id': v.string(),
        body: MicrosoftGraphWorkbookNamedItemSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookNamedItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookNamesWorkbookNamedItemIdMicrosoftGraphRange: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookNamedItem-id': v.string(),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookRangeSchema, v.nullable(v.object({}))]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookNamesWorkbookNamedItemIdWorksheet: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookNamedItem-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'charts', 'names', 'pivotTables', 'protection', 'tables'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookWorksheetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookOperations: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $search: v.optional(v.string()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'error',
                'error desc',
                'resourceLocation',
                'resourceLocation desc',
                'status',
                'status desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'error', 'resourceLocation', 'status'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookOperations: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        body: MicrosoftGraphWorkbookOperationSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookOperationsCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $search: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookOperationsWorkbookOperationId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookOperation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'error', 'resourceLocation', 'status'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookOperationsWorkbookOperationId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookOperation-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookOperationsWorkbookOperationId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookOperation-id': v.string(),
        body: MicrosoftGraphWorkbookOperationSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTables: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'columns', 'rows', 'sort', 'worksheet'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookTableCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTables: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        body: MicrosoftGraphWorkbookTableSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookTableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesMicrosoftGraphAdd: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        address: v.optional(v.nullable(v.string())),
        hasHeaders: v.optional(v.boolean(), false),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookTableSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesMicrosoftGraphCount: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string() }))
    .output(
      v.partial(
        v.object({
          value: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesMicrosoftGraphItemAtIndexIndex: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        index: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookTableSchema, v.nullable(v.object({}))]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookTable-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'columns', 'rows', 'sort', 'worksheet'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookTableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookTable-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookTable-id': v.string(),
        body: MicrosoftGraphWorkbookTableSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookTableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumns: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookTable-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'index',
                'index desc',
                'name',
                'name desc',
                'values',
                'values desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'index', 'name', 'values', 'filter'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'filter'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookTableColumnCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumns: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookTable-id': v.string(),
        body: MicrosoftGraphWorkbookTableColumnSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookTableColumnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookTable-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsMicrosoftGraphAdd:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
          index: v.optional(
            v.nullable(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          name: v.optional(v.nullable(v.string())),
          values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookTableColumnSchema, v.nullable(v.object({}))]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsMicrosoftGraphCount:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
        }),
      )
      .output(
        v.partial(
          v.object({
            value: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsMicrosoftGraphItemAtIndexIndex:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
          index: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookTableColumnSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'index', 'name', 'values', 'filter'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'filter'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookTableColumnSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'criteria'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookFilterSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilter:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilter:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
          criteria: v.optional(
            v.union([MicrosoftGraphWorkbookFilterCriteriaSchema, v.nullable(v.object({}))]),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyBottomItemsFilter:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
          count: v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyBottomPercentFilter:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
          percent: v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyCellColorFilter:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
          color: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyCustomFilter:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
          criteria1: v.optional(v.nullable(v.string())),
          criteria2: v.optional(v.nullable(v.string())),
          oper: v.optional(v.string()),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyDynamicFilter:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
          criteria: v.optional(v.string()),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyFontColorFilter:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
          color: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyIconFilter:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
          icon: v.optional(v.union([MicrosoftGraphWorkbookIconSchema, v.nullable(v.object({}))])),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyTopItemsFilter:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
          count: v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyTopPercentFilter:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
          percent: v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyValuesFilter:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
          values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphClear:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphDataBodyRange:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookRangeSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphHeaderRowRange:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookRangeSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphRange:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookRangeSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphTotalRowRange:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookRangeSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphClearFilters:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphConvertToRange:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookRangeSchema, v.nullable(v.object({}))]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphDataBodyRange:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookRangeSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphHeaderRowRange:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookRangeSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphRange: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookTable-id': v.string(),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookRangeSchema, v.nullable(v.object({}))]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphReapplyFilters:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphTotalRowRange:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookRangeSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRows: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookTable-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'index', 'index desc', 'values', 'values desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'index', 'values'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookTableRowCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRows: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookTable-id': v.string(),
        body: MicrosoftGraphWorkbookTableRowSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookTableRowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookTable-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsMicrosoftGraphAdd: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookTable-id': v.string(),
        index: v.optional(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
        values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookTableRowSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsMicrosoftGraphCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookTable-id': v.string(),
      }),
    )
    .output(
      v.partial(
        v.object({
          value: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsMicrosoftGraphItemAtIndexIndex:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
          index: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookTableRowSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsWorkbookTableRowId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookTable-id': v.string(),
        'workbookTableRow-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'index', 'values'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookTableRowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsWorkbookTableRowId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableRow-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsWorkbookTableRowId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookTable-id': v.string(),
        'workbookTableRow-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableRow-id': v.string(),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookRangeSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdSort: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookTable-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'fields', 'matchCase', 'method'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookTableSortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdSort: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookTable-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdSort: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookTable-id': v.string(),
        body: MicrosoftGraphWorkbookTableSortSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookTableSortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdSortMicrosoftGraphApply: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookTable-id': v.string(),
        fields: v.optional(
          v.array(v.union([MicrosoftGraphWorkbookSortFieldSchema, v.nullable(v.object({}))])),
        ),
        matchCase: v.optional(v.boolean(), false),
        method: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdSortMicrosoftGraphClear: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookTable-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdSortMicrosoftGraphReapply:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookTable-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdWorksheet: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookTable-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'charts', 'names', 'pivotTables', 'protection', 'tables'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookWorksheetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheets: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'name',
                'name desc',
                'position',
                'position desc',
                'visibility',
                'visibility desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'charts', 'names', 'pivotTables', 'protection', 'tables'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookWorksheetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheets: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        body: MicrosoftGraphWorkbookWorksheetSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookWorksheetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsMicrosoftGraphAdd: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        name: v.optional(v.nullable(v.string())),
      }),
    )
    .output(v.union([MicrosoftGraphWorkbookWorksheetSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookWorksheet-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'charts', 'names', 'pivotTables', 'protection', 'tables'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookWorksheetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookWorksheet-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookWorksheet-id': v.string(),
        body: MicrosoftGraphWorkbookWorksheetSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookWorksheetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdCharts: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookWorksheet-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'axes',
                'dataLabels',
                'format',
                'legend',
                'series',
                'title',
                'worksheet',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookChartCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdCharts: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookWorksheet-id': v.string(),
        body: MicrosoftGraphWorkbookChartSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookChartSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookWorksheet-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsMicrosoftGraphAdd:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          seriesBy: v.optional(v.string()),
          sourceData: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
          type: v.optional(v.string()),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookChartSchema, v.nullable(v.object({}))]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsMicrosoftGraphCount:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
        }),
      )
      .output(
        v.partial(
          v.object({
            value: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsMicrosoftGraphItemNameName:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          name: v.nullable(v.string()),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookChartSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsMicrosoftGraphItemAtIndexIndex:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          index: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookChartSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  '*',
                  'axes',
                  'dataLabels',
                  'format',
                  'legend',
                  'series',
                  'title',
                  'worksheet',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'categoryAxis', 'seriesAxis', 'valueAxis'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'categoryAxis', 'seriesAxis', 'valueAxis'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxes:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxes:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'format', 'majorGridlines', 'minorGridlines', 'title'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxis:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxis:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'font', 'line'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'font', 'line'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormatFont:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormatFont:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'color'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormatLine:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormatLine:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlines:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'visible', 'format'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'format'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlines:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlines:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'line'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'line'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlinesFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlinesFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'color'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlines:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'visible', 'format'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'format'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlines:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlines:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'line'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'line'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlinesFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlinesFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'color'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitle:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'text', 'visible', 'format'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'format'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitle:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitle:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'font'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'font'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitleFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitleFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitleFormatFont:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitleFormatFont:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'format', 'majorGridlines', 'minorGridlines', 'title'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxis:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxis:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'font', 'line'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'font', 'line'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormatFont:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormatFont:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'color'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormatLine:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormatLine:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlines:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'visible', 'format'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'format'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlines:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlines:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'line'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'line'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlinesFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlinesFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'color'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlines:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'visible', 'format'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'format'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlines:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlines:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'line'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'line'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlinesFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlinesFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'color'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitle:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'text', 'visible', 'format'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'format'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitle:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitle:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'font'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'font'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitleFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitleFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitleFormatFont:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitleFormatFont:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'format', 'majorGridlines', 'minorGridlines', 'title'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxis:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxis:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'font', 'line'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'font', 'line'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormatFont:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormatFont:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'color'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormatLine:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormatLine:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlines:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'visible', 'format'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'format'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlines:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlines:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'line'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'line'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlinesFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlinesFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'color'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlines:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'visible', 'format'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'format'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlines:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlines:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'line'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'line'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlinesFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlinesFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'color'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitle:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'text', 'visible', 'format'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'format'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitle:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitle:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'font'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'font'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitleFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitleFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitleFormatFont:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitleFormatFont:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'format'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartDataLabelsSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabels:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabels:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'fill', 'font'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'fill', 'font'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartDataLabelFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.literal('id')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFill:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFill:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFillMicrosoftGraphSetSolidColor:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          color: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFont:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFont:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFont:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'fill', 'font'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'fill', 'font'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAreaFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.literal('id')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFill:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFill:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFillMicrosoftGraphSetSolidColor:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          color: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFont:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFont:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFont:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'overlay', 'position', 'visible', 'format'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'format'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLegendSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegend:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegend:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'fill', 'font'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'fill', 'font'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLegendFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.literal('id')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFill:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFill:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFillMicrosoftGraphSetSolidColor:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          color: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFont:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFont:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFont:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .output(v.partial(v.object({ value: v.nullable(v.string()) })))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdMicrosoftGraphImageWidthWidth:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          width: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      )
      .output(v.partial(v.object({ value: v.nullable(v.string()) })))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdMicrosoftGraphImageWidthWidthHeightHeight:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          width: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          height: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      )
      .output(v.partial(v.object({ value: v.nullable(v.string()) })))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdMicrosoftGraphImageWidthWidthHeightHeightFittingModeFittingMode:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          width: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          height: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          fittingMode: v.string(),
        }),
      )
      .output(v.partial(v.object({ value: v.nullable(v.string()) })))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdMicrosoftGraphSetData:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          seriesBy: v.optional(v.string()),
          sourceData: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdMicrosoftGraphSetPosition:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          endCell: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
          startCell: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeries:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'id desc', 'name', 'name desc'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'name', 'format', 'points'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'format', 'points'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartSeriesCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeries:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesMicrosoftGraphCount:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .output(
        v.partial(
          v.object({
            value: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesMicrosoftGraphItemAtIndexIndex:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          index: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookChartSeriesSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'name', 'format', 'points'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'format', 'points'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartSeriesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'fill', 'line'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'fill', 'line'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartSeriesFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.literal('id')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatFill:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatFill:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatFillMicrosoftGraphSetSolidColor:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
          color: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatLine:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'color'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatLine:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatLine:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPoints:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'id desc', 'value', 'value desc'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'value', 'format'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'format'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartPointCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPoints:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsMicrosoftGraphCount:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
        }),
      )
      .output(
        v.partial(
          v.object({
            value: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsMicrosoftGraphItemAtIndexIndex:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
          index: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookChartPointSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
          'workbookChartPoint-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'value', 'format'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'format'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartPointSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
          'workbookChartPoint-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
          'workbookChartPoint-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
          'workbookChartPoint-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'fill'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'fill'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartPointFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
          'workbookChartPoint-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
          'workbookChartPoint-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
          'workbookChartPoint-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.literal('id')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormatFill:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
          'workbookChartPoint-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormatFill:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
          'workbookChartPoint-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
          'workbookChartPoint-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormatFillMicrosoftGraphSetSolidColor:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          'workbookChartSeries-id': v.string(),
          'workbookChartPoint-id': v.string(),
          color: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitle:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'overlay', 'text', 'visible', 'format'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'format'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartTitleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitle:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitle:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'fill', 'font'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'fill', 'font'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartTitleFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormat:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.literal('id')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFill:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFill:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFillMicrosoftGraphSetSolidColor:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          color: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFont:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFont:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFont:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookChart-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'charts', 'names', 'pivotTables', 'protection', 'tables'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookWorksheetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdMicrosoftGraphCellRowRowColumnColumn:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          row: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          column: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookRangeSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdMicrosoftGraphRange:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookRangeSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdMicrosoftGraphRangeAddressAddress:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          address: v.nullable(v.string()),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookRangeSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdMicrosoftGraphUsedRange:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookRangeSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdMicrosoftGraphUsedRangeValuesOnlyValuesOnly:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          valuesOnly: v.optional(v.boolean(), false),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookRangeSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNames: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookWorksheet-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'comment',
                'name',
                'scope',
                'type',
                'value',
                'visible',
                'worksheet',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'worksheet'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookNamedItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNames: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookWorksheet-id': v.string(),
        body: MicrosoftGraphWorkbookNamedItemSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookNamedItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookWorksheet-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesMicrosoftGraphAdd:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          comment: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          reference: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookNamedItemSchema, v.nullable(v.object({}))]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesMicrosoftGraphAddFormulaLocal:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          comment: v.optional(v.nullable(v.string())),
          formula: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookNamedItemSchema, v.nullable(v.object({}))]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesWorkbookNamedItemId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookNamedItem-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'comment',
                  'name',
                  'scope',
                  'type',
                  'value',
                  'visible',
                  'worksheet',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'worksheet'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookNamedItemSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesWorkbookNamedItemId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookNamedItem-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesWorkbookNamedItemId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookNamedItem-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookNamedItem-id': v.string(),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookRangeSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesWorkbookNamedItemIdWorksheet:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookNamedItem-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'charts', 'names', 'pivotTables', 'protection', 'tables'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookWorksheetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTables: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookWorksheet-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'name', 'name desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'name', 'worksheet'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'worksheet'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookPivotTableCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTables: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookWorksheet-id': v.string(),
        body: MicrosoftGraphWorkbookPivotTableSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookPivotTableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTablesCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookWorksheet-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTablesMicrosoftGraphRefreshAll:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTablesWorkbookPivotTableId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookPivotTable-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'name', 'worksheet'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'worksheet'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookPivotTableSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTablesWorkbookPivotTableId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookPivotTable-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTablesWorkbookPivotTableId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookPivotTable-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookPivotTable-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTablesWorkbookPivotTableIdWorksheet:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookPivotTable-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'charts', 'names', 'pivotTables', 'protection', 'tables'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookWorksheetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdProtection: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookWorksheet-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'options', 'protected'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookWorksheetProtectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdProtection: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookWorksheet-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdProtection: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookWorksheet-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          options: v.optional(
            v.union([
              MicrosoftGraphWorkbookWorksheetProtectionOptionsSchema,
              v.nullable(v.object({})),
            ]),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdProtectionMicrosoftGraphUnprotect:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTables: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookWorksheet-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'columns', 'rows', 'sort', 'worksheet'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookTableCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTables: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookWorksheet-id': v.string(),
        body: MicrosoftGraphWorkbookTableSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookTableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        'workbookWorksheet-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesMicrosoftGraphAdd:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          address: v.optional(v.nullable(v.string())),
          hasHeaders: v.optional(v.boolean(), false),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookTableSchema, v.nullable(v.object({}))]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesMicrosoftGraphCount:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
        }),
      )
      .output(
        v.partial(
          v.object({
            value: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesMicrosoftGraphItemAtIndexIndex:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          index: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookTableSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'columns', 'rows', 'sort', 'worksheet'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookTableSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'id desc',
                  'index',
                  'index desc',
                  'name',
                  'name desc',
                  'values',
                  'values desc',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'index', 'name', 'values', 'filter'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'filter'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookTableColumnCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumns:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsMicrosoftGraphAdd:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          index: v.optional(
            v.nullable(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          name: v.optional(v.nullable(v.string())),
          values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookTableColumnSchema, v.nullable(v.object({}))]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsMicrosoftGraphCount:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
        }),
      )
      .output(
        v.partial(
          v.object({
            value: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsMicrosoftGraphItemAtIndexIndex:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          index: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookTableColumnSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'index', 'name', 'values', 'filter'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'filter'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookTableColumnSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'criteria'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookFilterSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilter:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilter:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
          criteria: v.optional(
            v.union([MicrosoftGraphWorkbookFilterCriteriaSchema, v.nullable(v.object({}))]),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyBottomItemsFilter:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
          count: v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyBottomPercentFilter:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
          percent: v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyCellColorFilter:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
          color: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyCustomFilter:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
          criteria1: v.optional(v.nullable(v.string())),
          criteria2: v.optional(v.nullable(v.string())),
          oper: v.optional(v.string()),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyDynamicFilter:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
          criteria: v.optional(v.string()),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyFontColorFilter:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
          color: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyIconFilter:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
          icon: v.optional(v.union([MicrosoftGraphWorkbookIconSchema, v.nullable(v.object({}))])),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyTopItemsFilter:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
          count: v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyTopPercentFilter:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
          percent: v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyValuesFilter:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
          values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphClear:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphDataBodyRange:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookRangeSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphHeaderRowRange:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookRangeSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphRange:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookRangeSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphTotalRowRange:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableColumn-id': v.string(),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookRangeSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphClearFilters:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphConvertToRange:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookRangeSchema, v.nullable(v.object({}))]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphDataBodyRange:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookRangeSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphHeaderRowRange:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookRangeSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphRange:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookRangeSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphReapplyFilters:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphTotalRowRange:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookRangeSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRows:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist(['id', 'id desc', 'index', 'index desc', 'values', 'values desc']),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'index', 'values'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookTableRowCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRows:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsMicrosoftGraphAdd:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          index: v.optional(
            v.nullable(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          values: v.optional(v.union([MicrosoftGraphJsonSchema, v.nullable(v.object({}))])),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookTableRowSchema, v.nullable(v.object({}))]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsMicrosoftGraphCount:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
        }),
      )
      .output(
        v.partial(
          v.object({
            value: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsMicrosoftGraphItemAtIndexIndex:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          index: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookTableRowSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsWorkbookTableRowId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableRow-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'index', 'values'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookTableRowSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsWorkbookTableRowId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableRow-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsWorkbookTableRowId:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableRow-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          'workbookTableRow-id': v.string(),
        }),
      )
      .output(v.union([MicrosoftGraphWorkbookRangeSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdSort:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'fields', 'matchCase', 'method'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookTableSortSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdSort:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdSort:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          fields: v.optional(
            v.array(v.union([MicrosoftGraphWorkbookSortFieldSchema, v.nullable(v.object({}))])),
          ),
          matchCase: v.optional(v.boolean(), false),
          method: v.optional(v.string()),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdSortMicrosoftGraphClear:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdSortMicrosoftGraphReapply:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdWorksheet:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'driveItem-id': v.string(),
          'workbookWorksheet-id': v.string(),
          'workbookTable-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'charts', 'names', 'pivotTables', 'protection', 'tables'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookWorksheetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdList: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdList: t.procedure.input(v.object({ 'drive-id': v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDrivesDriveIdList: t.procedure
    .input(v.object({ 'drive-id': v.string(), body: MicrosoftGraphListSchema }))
    .output(MicrosoftGraphListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListColumns: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'sourceColumn'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphColumnDefinitionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListColumns: t.procedure
    .input(v.object({ 'drive-id': v.string(), body: MicrosoftGraphColumnDefinitionSchema }))
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListColumnsCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListColumnsColumnDefinitionId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'columnDefinition-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'sourceColumn'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListColumnsColumnDefinitionId: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'columnDefinition-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListColumnsColumnDefinitionId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'columnDefinition-id': v.string(),
        body: MicrosoftGraphColumnDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListColumnsColumnDefinitionIdSourceColumn: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'columnDefinition-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'sourceColumn'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypes: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist(['*', 'base', 'baseTypes', 'columnLinks', 'columnPositions', 'columns']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphContentTypeCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypes: t.procedure
    .input(v.object({ 'drive-id': v.string(), body: MicrosoftGraphContentTypeSchema }))
    .output(MicrosoftGraphContentTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesMicrosoftGraphAddCopy: t.procedure
    .input(v.object({ 'drive-id': v.string(), contentType: v.optional(v.string()) }))
    .output(v.union([MicrosoftGraphContentTypeSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesMicrosoftGraphAddCopyFromContentTypeHub: t.procedure
    .input(v.object({ 'drive-id': v.string(), contentTypeId: v.optional(v.string()) }))
    .output(v.union([MicrosoftGraphContentTypeSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesMicrosoftGraphGetCompatibleHubContentTypes: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(
          v.object({
            value: v.array(v.union([MicrosoftGraphContentTypeSchema, v.nullable(v.object({}))])),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'contentType-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist(['*', 'base', 'baseTypes', 'columnLinks', 'columnPositions', 'columns']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphContentTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListContentTypesContentTypeId: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'contentType-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListContentTypesContentTypeId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'contentType-id': v.string(),
        body: MicrosoftGraphContentTypeSchema,
      }),
    )
    .output(MicrosoftGraphContentTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdBase: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'contentType-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist(['*', 'base', 'baseTypes', 'columnLinks', 'columnPositions', 'columns']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphContentTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdBaseTypes: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'contentType-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist(['*', 'base', 'baseTypes', 'columnLinks', 'columnPositions', 'columns']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphContentTypeCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdBaseTypesCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'contentType-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdBaseTypesContentTypeId1: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'contentType-id': v.string(),
        'contentType-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist(['*', 'base', 'baseTypes', 'columnLinks', 'columnPositions', 'columns']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphContentTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnLinks: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'contentType-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'name', 'name desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'name'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphColumnLinkCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesContentTypeIdColumnLinks: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'contentType-id': v.string(),
        body: MicrosoftGraphColumnLinkSchema,
      }),
    )
    .output(MicrosoftGraphColumnLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnLinksCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'contentType-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'contentType-id': v.string(),
        'columnLink-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'name'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphColumnLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'contentType-id': v.string(),
        'columnLink-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'contentType-id': v.string(),
        'columnLink-id': v.string(),
        body: MicrosoftGraphColumnLinkSchema,
      }),
    )
    .output(MicrosoftGraphColumnLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnPositions: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'contentType-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'sourceColumn'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphColumnDefinitionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnPositionsCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'contentType-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnPositionsColumnDefinitionId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'contentType-id': v.string(),
        'columnDefinition-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'sourceColumn'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumns: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'contentType-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'sourceColumn'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphColumnDefinitionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesContentTypeIdColumns: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'contentType-id': v.string(),
        body: MicrosoftGraphColumnDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnsCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'contentType-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'contentType-id': v.string(),
        'columnDefinition-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'sourceColumn'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'contentType-id': v.string(),
        'columnDefinition-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'contentType-id': v.string(),
        'columnDefinition-id': v.string(),
        body: MicrosoftGraphColumnDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnsColumnDefinitionIdSourceColumn: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'contentType-id': v.string(),
        'columnDefinition-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'sourceColumn'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesContentTypeIdMicrosoftGraphAssociateWithHubSites: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'contentType-id': v.string(),
        hubSiteUrls: v.optional(v.array(v.string())),
        propagateToExistingLists: v.optional(v.nullable(v.boolean()), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesContentTypeIdMicrosoftGraphCopyToDefaultContentLocation:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'contentType-id': v.string(),
          destinationFileName: v.optional(v.nullable(v.string())),
          sourceFile: v.optional(MicrosoftGraphItemReferenceSchema),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdListContentTypesContentTypeIdMicrosoftGraphIsPublished: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'contentType-id': v.string() }))
    .output(v.object({ value: v.optional(v.boolean(), false) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesContentTypeIdMicrosoftGraphPublish: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'contentType-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesContentTypeIdMicrosoftGraphUnpublish: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'contentType-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListDrive: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDriveSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItems: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'createdByUser',
                'lastModifiedByUser',
                'analytics',
                'documentSetVersions',
                'driveItem',
                'fields',
                'versions',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphListItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListItems: t.procedure
    .input(v.object({ 'drive-id': v.string(), body: MicrosoftGraphListItemSchema }))
    .output(MicrosoftGraphListItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'listItem-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'createdByUser',
                'lastModifiedByUser',
                'analytics',
                'documentSetVersions',
                'driveItem',
                'fields',
                'versions',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphListItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListItemsListItemId: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'listItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListItemsListItemId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'listItem-id': v.string(),
        body: MicrosoftGraphListItemSchema,
      }),
    )
    .output(MicrosoftGraphListItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdAnalytics: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'listItem-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'allTime', 'itemActivityStats', 'lastSevenDays'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'allTime', 'itemActivityStats', 'lastSevenDays'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphItemAnalyticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdDocumentSetVersions: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'listItem-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fields'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDocumentSetVersionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListItemsListItemIdDocumentSetVersions: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'listItem-id': v.string(),
        body: MicrosoftGraphDocumentSetVersionSchema,
      }),
    )
    .output(MicrosoftGraphDocumentSetVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdDocumentSetVersionsCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'listItem-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'listItem-id': v.string(),
        'documentSetVersion-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fields'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDocumentSetVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'listItem-id': v.string(),
        'documentSetVersion-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'listItem-id': v.string(),
        'documentSetVersion-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'listItem-id': v.string(),
          'documentSetVersion-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdListItemsListItemIdDriveItem: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'listItem-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdDriveItemContent: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'listItem-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdListItemsListItemIdDriveItemContent: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'listItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdFields: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'listItem-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.literal('id')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphFieldValueSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListItemsListItemIdFields: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'listItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListItemsListItemIdFields: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'listItem-id': v.string(),
        body: MicrosoftGraphFieldValueSetSchema,
      }),
    )
    .output(MicrosoftGraphFieldValueSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdMicrosoftGraphGetActivitiesByInterval: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'listItem-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(
          v.object({
            value: v.array(
              v.union([MicrosoftGraphItemActivityStatSchema, v.nullable(v.object({}))]),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdMicrosoftGraphGetActivitiesByIntervalStartDateTimeStartDateTimeEndDateTimeEndDateTimeIntervalInterval:
    t.procedure
      .input(
        v.object({
          'drive-id': v.string(),
          'listItem-id': v.string(),
          startDateTime: v.nullable(v.string()),
          endDateTime: v.nullable(v.string()),
          interval: v.nullable(v.string()),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([MicrosoftGraphItemActivityStatSchema, v.nullable(v.object({}))]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdListItemsListItemIdVersions: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'listItem-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'publication',
                'publication desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist(['id', 'lastModifiedBy', 'lastModifiedDateTime', 'publication', 'fields']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fields'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphListItemVersionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListItemsListItemIdVersions: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'listItem-id': v.string(),
        body: MicrosoftGraphListItemVersionSchema,
      }),
    )
    .output(MicrosoftGraphListItemVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdVersionsCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'listItem-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdVersionsListItemVersionId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'listItem-id': v.string(),
        'listItemVersion-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist(['id', 'lastModifiedBy', 'lastModifiedDateTime', 'publication', 'fields']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fields'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphListItemVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListItemsListItemIdVersionsListItemVersionId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'listItem-id': v.string(),
        'listItemVersion-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListItemsListItemIdVersionsListItemVersionId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'listItem-id': v.string(),
        'listItemVersion-id': v.string(),
        body: MicrosoftGraphListItemVersionSchema,
      }),
    )
    .output(MicrosoftGraphListItemVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdVersionsListItemVersionIdFields: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'listItem-id': v.string(),
        'listItemVersion-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.literal('id')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphFieldValueSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListItemsListItemIdVersionsListItemVersionIdFields: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'listItem-id': v.string(),
        'listItemVersion-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListItemsListItemIdVersionsListItemVersionIdFields: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'listItem-id': v.string(),
        'listItemVersion-id': v.string(),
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
        v.object({
          'drive-id': v.string(),
          'listItem-id': v.string(),
          'listItemVersion-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdListOperations: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphRichLongRunningOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListOperations: t.procedure
    .input(v.object({ 'drive-id': v.string(), body: MicrosoftGraphRichLongRunningOperationSchema }))
    .output(MicrosoftGraphRichLongRunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListOperationsCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListOperationsRichLongRunningOperationId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'richLongRunningOperation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphRichLongRunningOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListOperationsRichLongRunningOperationId: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'richLongRunningOperation-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListOperationsRichLongRunningOperationId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'richLongRunningOperation-id': v.string(),
        body: MicrosoftGraphRichLongRunningOperationSchema,
      }),
    )
    .output(MicrosoftGraphRichLongRunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListSubscriptions: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSubscriptionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListSubscriptions: t.procedure
    .input(v.object({ 'drive-id': v.string(), body: MicrosoftGraphSubscriptionSchema }))
    .output(MicrosoftGraphSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListSubscriptionsCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListSubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'subscription-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListSubscriptionsSubscriptionId: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'subscription-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListSubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'subscription-id': v.string(),
        body: MicrosoftGraphSubscriptionSchema,
      }),
    )
    .output(MicrosoftGraphSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListSubscriptionsSubscriptionIdMicrosoftGraphReauthorize: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'subscription-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdMicrosoftGraphRecent: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(
          v.object({
            value: v.array(v.union([MicrosoftGraphDriveItemSchema, v.nullable(v.object({}))])),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdMicrosoftGraphSearchQQ: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        q: v.nullable(v.string()),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(
          v.object({
            value: v.array(v.union([MicrosoftGraphDriveItemSchema, v.nullable(v.object({}))])),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdMicrosoftGraphSharedWithMe: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(
          v.object({
            value: v.array(v.union([MicrosoftGraphDriveItemSchema, v.nullable(v.object({}))])),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdRoot: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdRootContent: t.procedure.input(v.object({ 'drive-id': v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putDrivesDriveIdRootContent: t.procedure
    .input(v.object({ 'drive-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdSpecial: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDriveItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdSpecialCount: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdSpecialDriveItemId: t.procedure
    .input(
      v.object({
        'drive-id': v.string(),
        'driveItem-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdSpecialDriveItemIdContent: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdSpecialDriveItemIdContent: t.procedure
    .input(v.object({ 'drive-id': v.string(), 'driveItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
