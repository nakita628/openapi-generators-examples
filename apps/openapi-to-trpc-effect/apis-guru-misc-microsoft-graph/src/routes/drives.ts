import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDriveCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrives: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphDriveSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDriveSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDriveSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'drive-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, body: MicrosoftGraphDriveSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDriveSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdBundles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDriveItemCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdBundlesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdBundlesDriveItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDriveItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdBundlesDriveItemIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdBundlesDriveItemIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdFollowing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDriveItemCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdFollowingCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdFollowingDriveItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDriveItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdFollowingDriveItemIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdFollowingDriveItemIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDriveItemCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, body: MicrosoftGraphDriveItemSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDriveItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDriveItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          body: MicrosoftGraphDriveItemSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDriveItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'allTime', 'itemActivityStats', 'lastSevenDays']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'allTime', 'itemActivityStats', 'lastSevenDays']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphItemAnalyticsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          body: MicrosoftGraphItemAnalyticsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphItemAnalyticsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsAllTime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'activities'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphItemActivityStatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'activities'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphItemActivityStatCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          body: MicrosoftGraphItemActivityStatSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphItemActivityStatSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'itemActivityStat-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'activities'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphItemActivityStatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'itemActivityStat-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'itemActivityStat-id': Schema.String,
          body: MicrosoftGraphItemActivityStatSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphItemActivityStatSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivities:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'itemActivityStat-id': Schema.String,
            $top: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $skip: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
            $count: Schema.optionalKey(Schema.Boolean),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'id desc',
                  'access',
                  'access desc',
                  'activityDateTime',
                  'activityDateTime desc',
                  'actor',
                  'actor desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'access', 'activityDateTime', 'actor', 'driveItem']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'driveItem'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphItemActivityCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivities:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'itemActivityStat-id': Schema.String,
            body: MicrosoftGraphItemActivitySchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphItemActivitySchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivitiesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'itemActivityStat-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivitiesItemActivityId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'itemActivityStat-id': Schema.String,
            'itemActivity-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'access', 'activityDateTime', 'actor', 'driveItem']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'driveItem'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphItemActivitySchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivitiesItemActivityId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'itemActivityStat-id': Schema.String,
            'itemActivity-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivitiesItemActivityId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'itemActivityStat-id': Schema.String,
            'itemActivity-id': Schema.String,
            body: MicrosoftGraphItemActivitySchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphItemActivitySchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivitiesItemActivityIdDriveItem:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'itemActivityStat-id': Schema.String,
            'itemActivity-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDriveItemSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivitiesItemActivityIdDriveItemContent:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'itemActivityStat-id': Schema.String,
            'itemActivity-id': Schema.String,
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivitiesItemActivityIdDriveItemContent:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'itemActivityStat-id': Schema.String,
            'itemActivity-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsLastSevenDays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'activities'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphItemActivityStatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdChildren: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDriveItemCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdChildren: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          body: MicrosoftGraphDriveItemSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDriveItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdChildrenCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdChildrenDriveItemId1: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'driveItem-id1': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDriveItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdChildrenDriveItemId1Content: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'driveItem-id1': Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdItemsDriveItemIdChildrenDriveItemId1Content: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'driveItem-id1': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdItemsDriveItemIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdListItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'createdByUser',
                'lastModifiedByUser',
                'analytics',
                'documentSetVersions',
                'driveItem',
                'fields',
                'versions',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphListItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphCheckin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          checkInAs: Schema.optionalKey(Schema.NullOr(Schema.String)),
          comment: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphCheckout: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          parentReference: Schema.optionalKey(
            Schema.Union([MicrosoftGraphItemReferenceSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphDriveItemSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphCreateLink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          expirationDateTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.isPattern(
                  /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
                ),
              ),
            ),
          ),
          message: Schema.optionalKey(Schema.NullOr(Schema.String)),
          password: Schema.optionalKey(Schema.NullOr(Schema.String)),
          retainInheritedPermissions: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          scope: Schema.optionalKey(Schema.NullOr(Schema.String)),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphPermissionSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphCreateUploadSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          item: Schema.optionalKey(
            Schema.Union([
              MicrosoftGraphDriveItemUploadablePropertiesSchema,
              Schema.NullOr(Schema.Struct({})),
            ]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphUploadSessionSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdMicrosoftGraphDelta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseDeltaFunctionResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([MicrosoftGraphDriveItemSchema, Schema.NullOr(Schema.Struct({}))]),
              ),
            ),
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdMicrosoftGraphDeltaTokenToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          token: Schema.NullOr(Schema.String),
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseDeltaFunctionResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([MicrosoftGraphDriveItemSchema, Schema.NullOr(Schema.Struct({}))]),
              ),
            ),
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphFollow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphDriveItemSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdMicrosoftGraphGetActivitiesByInterval: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphItemActivityStatSchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
              ),
            ),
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdMicrosoftGraphGetActivitiesByIntervalStartDateTimeStartDateTimeEndDateTimeEndDateTimeIntervalInterval:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            startDateTime: Schema.NullOr(Schema.String),
            endDateTime: Schema.NullOr(Schema.String),
            interval: Schema.NullOr(Schema.String),
            $top: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $skip: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
            $count: Schema.optionalKey(Schema.Boolean),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = BaseCollectionPaginationCountResponseSchema
            const M1 = Schema.Struct({
              value: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    MicrosoftGraphItemActivityStatSchema,
                    Schema.NullOr(Schema.Struct({})),
                  ]),
                ),
              ),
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
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphInvite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          expirationDateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(Schema.NullOr(Schema.String)),
          password: Schema.optionalKey(Schema.NullOr(Schema.String)),
          recipients: Schema.optionalKey(Schema.Array(MicrosoftGraphDriveRecipientSchema)),
          requireSignIn: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          retainInheritedPermissions: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          roles: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          sendInvitation: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([MicrosoftGraphPermissionSchema, Schema.NullOr(Schema.Struct({}))]),
              ),
            ),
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          page: Schema.optionalKey(Schema.NullOr(Schema.String)),
          zoom: Schema.optionalKey(
            Schema.NullOr(Schema.Union([Schema.Number, Schema.String, ReferenceNumericSchema])),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphItemPreviewInfoSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          parentReference: Schema.optionalKey(
            Schema.Union([MicrosoftGraphItemReferenceSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphDriveItemSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdMicrosoftGraphSearchQQ: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          q: Schema.NullOr(Schema.String),
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([MicrosoftGraphDriveItemSchema, Schema.NullOr(Schema.Struct({}))]),
              ),
            ),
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphUnfollow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphValidatePermission: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          challengeToken: Schema.optionalKey(Schema.NullOr(Schema.String)),
          password: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPermissionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          body: MicrosoftGraphPermissionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPermissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdPermissionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdPermissionsPermissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'permission-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPermissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdPermissionsPermissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'permission-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdPermissionsPermissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'permission-id': Schema.String,
          body: MicrosoftGraphPermissionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPermissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdPermissionsPermissionIdMicrosoftGraphGrant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'permission-id': Schema.String,
          recipients: Schema.optionalKey(
            Schema.Array(
              Schema.Union([MicrosoftGraphDriveRecipientSchema, Schema.NullOr(Schema.Struct({}))]),
            ),
          ),
          roles: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([MicrosoftGraphPermissionSchema, Schema.NullOr(Schema.Struct({}))]),
              ),
            ),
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSubscriptionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          body: MicrosoftGraphSubscriptionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdSubscriptionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'subscription-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSubscriptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'subscription-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'subscription-id': Schema.String,
          body: MicrosoftGraphSubscriptionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdSubscriptionsSubscriptionIdMicrosoftGraphReauthorize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'subscription-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdThumbnails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'large', 'medium', 'small', 'source'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphThumbnailSetCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdThumbnails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          body: MicrosoftGraphThumbnailSetSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphThumbnailSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdThumbnailsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdThumbnailsThumbnailSetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'thumbnailSet-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'large', 'medium', 'small', 'source'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphThumbnailSetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdThumbnailsThumbnailSetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'thumbnailSet-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdThumbnailsThumbnailSetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'thumbnailSet-id': Schema.String,
          body: MicrosoftGraphThumbnailSetSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphThumbnailSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'publication',
                'content',
                'size',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDriveItemVersionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          body: MicrosoftGraphDriveItemVersionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDriveItemVersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdVersionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdVersionsDriveItemVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'driveItemVersion-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'publication',
                'content',
                'size',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDriveItemVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdVersionsDriveItemVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'driveItemVersion-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdVersionsDriveItemVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'driveItemVersion-id': Schema.String,
          body: MicrosoftGraphDriveItemVersionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDriveItemVersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdVersionsDriveItemVersionIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'driveItemVersion-id': Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdItemsDriveItemIdVersionsDriveItemVersionIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'driveItemVersion-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdVersionsDriveItemVersionIdMicrosoftGraphRestoreVersion:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'driveItemVersion-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbook: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'application',
                'comments',
                'functions',
                'names',
                'operations',
                'tables',
                'worksheets',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'application',
                'comments',
                'functions',
                'names',
                'operations',
                'tables',
                'worksheets',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbook: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbook: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          body: MicrosoftGraphWorkbookSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookApplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'calculationMode'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookApplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookApplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          body: MicrosoftGraphWorkbookApplicationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookApplicationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookApplicationMicrosoftGraphCalculate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          calculationType: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'content',
                'content desc',
                'contentType',
                'contentType desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'content', 'contentType', 'replies'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'replies'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookCommentCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          body: MicrosoftGraphWorkbookCommentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookCommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookCommentsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookComment-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'content', 'contentType', 'replies'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'replies'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookCommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookComment-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookComment-id': Schema.String,
          body: MicrosoftGraphWorkbookCommentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookCommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentIdReplies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookComment-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'content',
                'content desc',
                'contentType',
                'contentType desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'content', 'contentType'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookCommentReplyCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentIdReplies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookComment-id': Schema.String,
          body: MicrosoftGraphWorkbookCommentReplySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookCommentReplySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentIdRepliesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookComment-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentIdRepliesWorkbookCommentReplyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookComment-id': Schema.String,
            'workbookCommentReply-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'content', 'contentType'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookCommentReplySchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentIdRepliesWorkbookCommentReplyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookComment-id': Schema.String,
            'workbookCommentReply-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentIdRepliesWorkbookCommentReplyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookComment-id': Schema.String,
            'workbookCommentReply-id': Schema.String,
            body: MicrosoftGraphWorkbookCommentReplySchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookCommentReplySchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookFunctions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $select: Schema.optionalKey(Schema.Array(Schema.Literal('id')).check(Schema.isUnique())),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookFunctionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookFunctions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookFunctions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          body: MicrosoftGraphWorkbookFunctionsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookFunctionsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAbs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAccrInt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          basis: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          calcMethod: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          firstInterest: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          frequency: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          issue: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          par: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          rate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          settlement: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAccrIntM: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          basis: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          issue: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          par: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          rate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          settlement: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAcos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAcosh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAcot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAcoth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAmorDegrc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          basis: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          cost: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          datePurchased: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          firstPeriod: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          period: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          rate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          salvage: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAmorLinc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          basis: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          cost: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          datePurchased: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          firstPeriod: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          period: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          rate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          salvage: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAnd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphArabic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          text: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAreas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          reference: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAsc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          text: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAsin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAsinh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAtan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAtan2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          xNum: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          yNum: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAtanh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAveDev: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAverage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAverageA: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAverageIf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          averageRange: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          criteria: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          range: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAverageIfs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          averageRange: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBahtText: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBase: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          minLength: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          radix: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBesselI: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          n: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBesselJ: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          n: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBesselK: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          n: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBesselY: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          n: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBetaDist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          A: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          B: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          alpha: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          beta: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          cumulative: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBetaInv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          A: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          B: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          alpha: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          beta: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          probability: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBin2Dec: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBin2Hex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          places: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBin2Oct: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          places: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBinomDist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          cumulative: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          numberS: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          probabilityS: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          trials: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBinomDistRange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          numberS: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          numberS2: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          probabilityS: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          trials: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBinomInv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          alpha: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          probabilityS: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          trials: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBitand: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number1: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          number2: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBitlshift: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          shiftAmount: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBitor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number1: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          number2: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBitrshift: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          shiftAmount: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBitxor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number1: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          number2: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCeilingMath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          mode: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          significance: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCeilingPrecise: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          significance: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphChar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphChiSqDist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          cumulative: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          degFreedom: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphChiSqDistRT: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          degFreedom: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphChiSqInv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          degFreedom: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          probability: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphChiSqInvRT: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          degFreedom: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          probability: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphChoose: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          indexNum: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphClean: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          text: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          text: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphColumns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          array: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCombin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          numberChosen: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCombina: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          numberChosen: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphComplex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          iNum: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          realNum: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          suffix: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphConcatenate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphConfidenceNorm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          alpha: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          size: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          standardDev: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphConfidenceT: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          alpha: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          size: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          standardDev: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphConvert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          fromUnit: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          toUnit: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCosh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCountA: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCountBlank: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          range: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCountIf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          criteria: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          range: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCountIfs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoupDayBs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          basis: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          frequency: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          maturity: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          settlement: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoupDays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          basis: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          frequency: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          maturity: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          settlement: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoupDaysNc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          basis: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          frequency: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          maturity: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          settlement: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoupNcd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          basis: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          frequency: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          maturity: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          settlement: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoupNum: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          basis: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          frequency: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          maturity: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          settlement: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoupPcd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          basis: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          frequency: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          maturity: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          settlement: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCsc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCsch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCumIPmt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          endPeriod: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          nper: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          pv: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          rate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          startPeriod: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          type: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCumPrinc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          endPeriod: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          nper: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          pv: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          rate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          startPeriod: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          type: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          day: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          month: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          year: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDatevalue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          dateText: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDaverage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          criteria: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          database: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          field: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDay: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          serialNumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          endDate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          startDate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDays360: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          endDate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          method: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          startDate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDb: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          cost: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          life: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          month: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          period: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          salvage: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDbcs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          text: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDcount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          criteria: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          database: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          field: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDcountA: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          criteria: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          database: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          field: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDdb: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          cost: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          factor: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          life: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          period: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          salvage: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDec2Bin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          places: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDec2Hex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          places: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDec2Oct: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          places: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDecimal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          radix: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDegrees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          angle: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDelta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number1: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          number2: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDevSq: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          criteria: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          database: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          field: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDisc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          basis: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          maturity: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          pr: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          redemption: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          settlement: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDmax: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          criteria: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          database: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          field: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDmin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          criteria: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          database: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          field: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDollar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          decimals: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDollarDe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          fraction: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          fractionalDollar: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDollarFr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          decimalDollar: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          fraction: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDproduct: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          criteria: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          database: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          field: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDstDev: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          criteria: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          database: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          field: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDstDevP: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          criteria: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          database: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          field: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDsum: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          criteria: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          database: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          field: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDuration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          basis: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          coupon: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          frequency: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          maturity: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          settlement: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          yld: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDvar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          criteria: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          database: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          field: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDvarP: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          criteria: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          database: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          field: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphEcmaCeiling: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          significance: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphEdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          months: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          startDate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphEffect: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          nominalRate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          npery: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphEoMonth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          months: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          startDate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphErf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          lowerLimit: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          upperLimit: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphErfC: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphErfCPrecise: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          X: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphErfPrecise: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          X: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphErrorType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          errorVal: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphEven: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphExact: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          text1: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          text2: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphExp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphExponDist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          cumulative: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          lambda: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFDist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          cumulative: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          degFreedom1: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          degFreedom2: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFDistRT: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          degFreedom1: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          degFreedom2: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFInv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          degFreedom1: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          degFreedom2: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          probability: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFInvRT: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          degFreedom1: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          degFreedom2: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          probability: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFact: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFactDouble: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFalse: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFind: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          findText: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          startNum: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          withinText: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFindB: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          findText: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          startNum: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          withinText: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFisher: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFisherInv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          y: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFixed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          decimals: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          noCommas: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFloorMath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          mode: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          significance: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFloorPrecise: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          significance: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          nper: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          pmt: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          pv: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          rate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          type: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFvschedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          principal: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          schedule: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGamma: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGammaLn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGammaLnPrecise: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGammaDist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          alpha: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          beta: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          cumulative: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGammaInv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          alpha: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          beta: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          probability: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGauss: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGcd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGeStep: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          step: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGeoMean: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHarMean: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHex2Bin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          places: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHex2Dec: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHex2Oct: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          places: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHlookup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          lookupValue: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          rangeLookup: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          rowIndexNum: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          tableArray: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHour: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          serialNumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHypGeomDist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          cumulative: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          numberPop: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          numberSample: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          populationS: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          sampleS: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHyperlink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          friendlyName: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          linkLocation: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          logicalTest: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          valueIfFalse: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          valueIfTrue: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImAbs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          inumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImArgument: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          inumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImConjugate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          inumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImCos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          inumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImCosh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          inumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImCot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          inumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImCsc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          inumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImCsch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          inumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImDiv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          inumber1: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          inumber2: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImExp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          inumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImLn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          inumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImLog10: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          inumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImLog2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          inumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImPower: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          inumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImProduct: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImReal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          inumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSec: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          inumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSech: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          inumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          inumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSinh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          inumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSqrt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          inumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSub: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          inumber1: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          inumber2: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSum: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImTan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          inumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImaginary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          inumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphInt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIntRate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          basis: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          investment: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          maturity: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          redemption: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          settlement: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIpmt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          fv: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          nper: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          per: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          pv: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          rate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          type: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIrr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          guess: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsErr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          value: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsError: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          value: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsEven: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsFormula: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          reference: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsLogical: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          value: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsNA: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          value: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsNonText: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          value: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          value: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsOdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsText: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          value: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsoWeekNum: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          date: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsoCeiling: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          significance: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIspmt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          nper: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          per: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          pv: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          rate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsref: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          value: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphKurt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLarge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          array: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          k: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLcm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLeft: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          numChars: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          text: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLeftb: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          numBytes: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          text: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLen: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          text: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLenb: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          text: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLog: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          base: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLog10: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLogNormDist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          cumulative: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          mean: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          standardDev: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLogNormInv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          mean: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          probability: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          standardDev: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLookup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          lookupValue: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          lookupVector: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          resultVector: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLower: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          text: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          lookupArray: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          lookupValue: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          matchType: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMax: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMaxA: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMduration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          basis: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          coupon: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          frequency: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          maturity: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          settlement: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          yld: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMedian: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          numChars: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          startNum: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          text: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMidb: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          numBytes: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          startNum: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          text: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMinA: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMinute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          serialNumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMirr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          financeRate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          reinvestRate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMod: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          divisor: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMonth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          serialNumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMround: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          multiple: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMultiNomial: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphN: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          value: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNa: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNegBinomDist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          cumulative: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          numberF: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          numberS: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          probabilityS: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNetworkDays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          endDate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          holidays: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          startDate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNetworkDaysIntl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          endDate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          holidays: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          startDate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          weekend: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNominal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          effectRate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          npery: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNormDist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          cumulative: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          mean: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          standardDev: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNormInv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          mean: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          probability: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          standardDev: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNormSDist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          cumulative: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          z: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNormSInv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          probability: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          logical: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNper: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          fv: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          pmt: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          pv: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          rate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          type: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNpv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          rate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNumberValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          decimalSeparator: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          groupSeparator: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          text: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOct2Bin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          places: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOct2Dec: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOct2Hex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          places: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOddFPrice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          basis: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          firstCoupon: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          frequency: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          issue: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          maturity: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          rate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          redemption: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          settlement: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          yld: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOddFYield: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          basis: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          firstCoupon: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          frequency: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          issue: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          maturity: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          pr: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          rate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          redemption: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          settlement: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOddLPrice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          basis: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          frequency: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          lastInterest: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          maturity: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          rate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          redemption: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          settlement: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          yld: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOddLYield: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          basis: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          frequency: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          lastInterest: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          maturity: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          pr: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          rate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          redemption: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          settlement: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPduration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          fv: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          pv: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          rate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPercentRankExc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          array: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          significance: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPercentRankInc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          array: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          significance: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPercentileExc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          array: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          k: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPercentileInc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          array: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          k: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPermut: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          numberChosen: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPermutationa: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          numberChosen: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPhi: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPi: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPmt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          fv: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          nper: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          pv: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          rate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          type: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPoissonDist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          cumulative: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          mean: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPower: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          power: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPpmt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          fv: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          nper: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          per: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          pv: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          rate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          type: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPrice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          basis: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          frequency: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          maturity: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          rate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          redemption: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          settlement: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          yld: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPriceDisc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          basis: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          discount: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          maturity: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          redemption: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          settlement: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPriceMat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          basis: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          issue: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          maturity: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          rate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          settlement: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          yld: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphProduct: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphProper: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          text: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          fv: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          nper: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          pmt: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          rate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          type: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphQuartileExc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          array: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          quart: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphQuartileInc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          array: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          quart: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphQuotient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          denominator: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          numerator: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRadians: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          angle: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRand: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRandBetween: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          bottom: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          top: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRankAvg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          order: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          ref: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRankEq: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          order: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          ref: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          fv: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          guess: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          nper: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          pmt: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          pv: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          type: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphReceived: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          basis: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          discount: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          investment: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          maturity: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          settlement: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphReplace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          newText: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          numChars: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          oldText: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          startNum: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphReplaceB: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          newText: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          numBytes: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          oldText: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          startNum: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          numberTimes: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          text: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRight: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          numChars: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          text: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRightb: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          numBytes: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          text: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRoman: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          form: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRound: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          numDigits: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRoundDown: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          numDigits: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRoundUp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          numDigits: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          array: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRri: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          fv: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          nper: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          pv: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSec: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSech: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSecond: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          serialNumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSeriesSum: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          coefficients: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          m: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          n: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSheet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          value: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSheets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          reference: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSign: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSinh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSkew: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSkewP: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSln: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          cost: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          life: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          salvage: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSmall: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          array: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          k: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSqrt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSqrtPi: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphStDevA: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphStDevPA: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphStDevP: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphStDevS: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphStandardize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          mean: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          standardDev: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSubstitute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          instanceNum: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          newText: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          oldText: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          text: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSubtotal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          functionNum: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSum: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSumIf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          criteria: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          range: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          sumRange: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSumIfs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          sumRange: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSumSq: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSyd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          cost: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          life: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          per: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          salvage: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphT: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          value: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTDist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          cumulative: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          degFreedom: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTDist2T: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          degFreedom: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTDistRT: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          degFreedom: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTInv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          degFreedom: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          probability: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTInv2T: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          degFreedom: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          probability: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTanh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTbillEq: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          discount: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          maturity: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          settlement: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTbillPrice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          discount: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          maturity: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          settlement: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTbillYield: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          maturity: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          pr: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          settlement: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphText: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          formatText: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          value: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          hour: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          minute: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          second: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTimevalue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          timeText: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphToday: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTrim: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          text: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTrimMean: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          array: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          percent: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTrue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTrunc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          numDigits: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          value: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphUnichar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphUnicode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          text: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphUpper: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          text: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphUsdollar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          decimals: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          number: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          text: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphVarA: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphVarPA: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphVarP: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphVarS: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphVdb: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          cost: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          endPeriod: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          factor: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          life: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          noSwitch: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          salvage: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          startPeriod: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphVlookup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          colIndexNum: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          lookupValue: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          rangeLookup: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          tableArray: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphWeekNum: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          returnType: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          serialNumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphWeekday: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          returnType: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          serialNumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphWeibullDist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          alpha: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          beta: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          cumulative: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphWorkDay: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          days: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          holidays: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          startDate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphWorkDayIntl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          days: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          holidays: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          startDate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          weekend: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphXirr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          dates: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          guess: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphXnpv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          dates: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          rate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphXor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphYear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          serialNumber: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphYearFrac: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          basis: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          endDate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          startDate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphYield: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          basis: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          frequency: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          maturity: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          pr: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          rate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          redemption: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          settlement: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphYieldDisc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          basis: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          maturity: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          pr: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          redemption: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          settlement: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphYieldMat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          basis: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          issue: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          maturity: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          pr: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          rate: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          settlement: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphZTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          array: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          sigma: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          x: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphWorkbookFunctionResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookMicrosoftGraphCloseSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookMicrosoftGraphCreateSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          persistChanges: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphWorkbookSessionInfoSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookMicrosoftGraphRefreshSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookMicrosoftGraphSessionInfoResourceKeyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          key: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphWorkbookSessionInfoSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookMicrosoftGraphTableRowOperationResultKeyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          key: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphWorkbookTableRowSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'comment',
                'name',
                'scope',
                'type',
                'value',
                'visible',
                'worksheet',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'worksheet'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookNamedItemCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          body: MicrosoftGraphWorkbookNamedItemSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookNamedItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookNamesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookNamesMicrosoftGraphAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          comment: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          reference: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphWorkbookNamedItemSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookNamesMicrosoftGraphAddFormulaLocal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          comment: Schema.optionalKey(Schema.NullOr(Schema.String)),
          formula: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphWorkbookNamedItemSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookNamesWorkbookNamedItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookNamedItem-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'comment',
                'name',
                'scope',
                'type',
                'value',
                'visible',
                'worksheet',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'worksheet'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookNamedItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookNamesWorkbookNamedItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookNamedItem-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookNamesWorkbookNamedItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookNamedItem-id': Schema.String,
          body: MicrosoftGraphWorkbookNamedItemSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookNamedItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookNamesWorkbookNamedItemIdMicrosoftGraphRange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookNamedItem-id': Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphWorkbookRangeSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookNamesWorkbookNamedItemIdWorksheet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookNamedItem-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'charts', 'names', 'pivotTables', 'protection', 'tables']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookWorksheetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'error',
                'error desc',
                'resourceLocation',
                'resourceLocation desc',
                'status',
                'status desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'error', 'resourceLocation', 'status'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookOperationCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          body: MicrosoftGraphWorkbookOperationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookOperationsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookOperationsWorkbookOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookOperation-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'error', 'resourceLocation', 'status'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookOperationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookOperationsWorkbookOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookOperation-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookOperationsWorkbookOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookOperation-id': Schema.String,
          body: MicrosoftGraphWorkbookOperationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'columns', 'rows', 'sort', 'worksheet'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          body: MicrosoftGraphWorkbookTableSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesMicrosoftGraphAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          address: Schema.optionalKey(Schema.NullOr(Schema.String)),
          hasHeaders: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphWorkbookTableSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesMicrosoftGraphCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesMicrosoftGraphItemAtIndexIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          index: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(-2147483648),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphWorkbookTableSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookTable-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'columns', 'rows', 'sort', 'worksheet'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookTable-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookTable-id': Schema.String,
          body: MicrosoftGraphWorkbookTableSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookTable-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'index',
                'index desc',
                'name',
                'name desc',
                'values',
                'values desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'index', 'name', 'values', 'filter'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'filter'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableColumnCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookTable-id': Schema.String,
          body: MicrosoftGraphWorkbookTableColumnSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableColumnSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookTable-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsMicrosoftGraphAdd:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
            index: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isInt32(),
                  Schema.isGreaterThanOrEqualTo(-2147483648),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
              ),
            ),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            values: Schema.optionalKey(
              Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookTableColumnSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsMicrosoftGraphCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            value: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
            index: Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookTableColumnSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'index', 'name', 'values', 'filter'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'filter'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableColumnSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            body: MicrosoftGraphWorkbookTableColumnSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableColumnSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilter:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'criteria'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookFilterSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilter:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilter:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            body: MicrosoftGraphWorkbookFilterSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookFilterSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApply:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            criteria: Schema.optionalKey(
              Schema.Union([
                MicrosoftGraphWorkbookFilterCriteriaSchema,
                Schema.NullOr(Schema.Struct({})),
              ]),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyBottomItemsFilter:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            count: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyBottomPercentFilter:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            percent: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyCellColorFilter:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            color: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyCustomFilter:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            criteria1: Schema.optionalKey(Schema.NullOr(Schema.String)),
            criteria2: Schema.optionalKey(Schema.NullOr(Schema.String)),
            oper: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyDynamicFilter:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            criteria: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyFontColorFilter:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            color: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyIconFilter:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            icon: Schema.optionalKey(
              Schema.Union([MicrosoftGraphWorkbookIconSchema, Schema.NullOr(Schema.Struct({}))]),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyTopItemsFilter:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            count: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyTopPercentFilter:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            percent: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyValuesFilter:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            values: Schema.optionalKey(
              Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphClear:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphDataBodyRange:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookRangeSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphHeaderRowRange:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookRangeSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphRange:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookRangeSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphTotalRowRange:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookRangeSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphClearFilters:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphConvertToRange:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookRangeSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphDataBodyRange:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookRangeSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphHeaderRowRange:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookRangeSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphRange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookTable-id': Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphWorkbookRangeSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphReapplyFilters:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphTotalRowRange:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookRangeSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookTable-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'index', 'index desc', 'values', 'values desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'index', 'values'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableRowCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookTable-id': Schema.String,
          body: MicrosoftGraphWorkbookTableRowSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableRowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookTable-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsMicrosoftGraphAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookTable-id': Schema.String,
          index: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          ),
          values: Schema.optionalKey(
            Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphWorkbookTableRowSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsMicrosoftGraphCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookTable-id': Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
            index: Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookTableRowSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsWorkbookTableRowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookTable-id': Schema.String,
          'workbookTableRow-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'index', 'values'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableRowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsWorkbookTableRowId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableRow-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsWorkbookTableRowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookTable-id': Schema.String,
          'workbookTableRow-id': Schema.String,
          body: MicrosoftGraphWorkbookTableRowSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableRowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsWorkbookTableRowIdMicrosoftGraphRange:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableRow-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookRangeSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdSort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookTable-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'fields', 'matchCase', 'method'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableSortSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdSort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookTable-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdSort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookTable-id': Schema.String,
          body: MicrosoftGraphWorkbookTableSortSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableSortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdSortMicrosoftGraphApply: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookTable-id': Schema.String,
          fields: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                MicrosoftGraphWorkbookSortFieldSchema,
                Schema.NullOr(Schema.Struct({})),
              ]),
            ),
          ),
          matchCase: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          method: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdSortMicrosoftGraphClear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookTable-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdSortMicrosoftGraphReapply:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookTable-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdWorksheet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookTable-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'charts', 'names', 'pivotTables', 'protection', 'tables']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookWorksheetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'name',
                'name desc',
                'position',
                'position desc',
                'visibility',
                'visibility desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'charts', 'names', 'pivotTables', 'protection', 'tables']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookWorksheetCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          body: MicrosoftGraphWorkbookWorksheetSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookWorksheetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsMicrosoftGraphAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphWorkbookWorksheetSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookWorksheet-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'charts', 'names', 'pivotTables', 'protection', 'tables']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookWorksheetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookWorksheet-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookWorksheet-id': Schema.String,
          body: MicrosoftGraphWorkbookWorksheetSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookWorksheetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdCharts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookWorksheet-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'axes',
                'dataLabels',
                'format',
                'legend',
                'series',
                'title',
                'worksheet',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdCharts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookWorksheet-id': Schema.String,
          body: MicrosoftGraphWorkbookChartSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookWorksheet-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsMicrosoftGraphAdd:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            seriesBy: Schema.optionalKey(Schema.String),
            sourceData: Schema.optionalKey(
              Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
            ),
            type: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookChartSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsMicrosoftGraphCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            value: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            name: Schema.NullOr(Schema.String),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookChartSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsMicrosoftGraphItemAtIndexIndex:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            index: Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookChartSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  '*',
                  'axes',
                  'dataLabels',
                  'format',
                  'legend',
                  'series',
                  'title',
                  'worksheet',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxes:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'categoryAxis', 'seriesAxis', 'valueAxis']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'categoryAxis', 'seriesAxis', 'valueAxis'])).check(
                Schema.isUnique(),
              ),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAxesSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxes:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxes:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartAxesSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAxesSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxis:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['*', 'format', 'majorGridlines', 'minorGridlines', 'title']),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAxisSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxis:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxis:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartAxisSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAxisSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'font', 'line'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'font', 'line'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAxisFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartAxisFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAxisFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFontSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartFontSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFontSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'color'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartLineFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartLineFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartLineFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlines:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'visible', 'format'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'format'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartGridlinesSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlines:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlines:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartGridlinesSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartGridlinesSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlinesFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'line'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'line'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartGridlinesFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlinesFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlinesFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartGridlinesFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartGridlinesFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'color'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartLineFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartLineFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartLineFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlinesFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlines:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'visible', 'format'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'format'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartGridlinesSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlines:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlines:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartGridlinesSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartGridlinesSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlinesFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'line'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'line'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartGridlinesFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlinesFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlinesFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartGridlinesFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartGridlinesFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'color'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartLineFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartLineFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartLineFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlinesFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitle:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'text', 'visible', 'format'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'format'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAxisTitleSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitle:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitle:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartAxisTitleSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAxisTitleSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitleFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'font'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'font'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAxisTitleFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitleFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitleFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartAxisTitleFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAxisTitleFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitleFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFontSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitleFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitleFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartFontSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFontSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxis:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['*', 'format', 'majorGridlines', 'minorGridlines', 'title']),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAxisSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxis:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxis:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartAxisSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAxisSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'font', 'line'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'font', 'line'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAxisFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartAxisFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAxisFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFontSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartFontSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFontSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'color'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartLineFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartLineFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartLineFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlines:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'visible', 'format'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'format'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartGridlinesSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlines:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlines:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartGridlinesSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartGridlinesSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlinesFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'line'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'line'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartGridlinesFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlinesFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlinesFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartGridlinesFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartGridlinesFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'color'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartLineFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartLineFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartLineFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlinesFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlines:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'visible', 'format'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'format'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartGridlinesSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlines:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlines:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartGridlinesSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartGridlinesSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlinesFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'line'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'line'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartGridlinesFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlinesFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlinesFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartGridlinesFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartGridlinesFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'color'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartLineFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartLineFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartLineFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlinesFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitle:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'text', 'visible', 'format'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'format'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAxisTitleSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitle:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitle:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartAxisTitleSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAxisTitleSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitleFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'font'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'font'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAxisTitleFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitleFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitleFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartAxisTitleFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAxisTitleFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitleFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFontSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitleFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitleFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartFontSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFontSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxis:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['*', 'format', 'majorGridlines', 'minorGridlines', 'title']),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAxisSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxis:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxis:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartAxisSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAxisSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'font', 'line'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'font', 'line'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAxisFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartAxisFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAxisFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFontSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartFontSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFontSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'color'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartLineFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartLineFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartLineFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlines:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'visible', 'format'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'format'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartGridlinesSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlines:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlines:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartGridlinesSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartGridlinesSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlinesFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'line'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'line'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartGridlinesFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlinesFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlinesFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartGridlinesFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartGridlinesFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'color'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartLineFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartLineFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartLineFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlinesFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlines:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'visible', 'format'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'format'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartGridlinesSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlines:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlines:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartGridlinesSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartGridlinesSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlinesFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'line'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'line'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartGridlinesFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlinesFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlinesFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartGridlinesFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartGridlinesFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'color'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartLineFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartLineFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartLineFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlinesFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitle:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'text', 'visible', 'format'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'format'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAxisTitleSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitle:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitle:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartAxisTitleSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAxisTitleSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitleFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'font'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'font'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAxisTitleFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitleFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitleFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartAxisTitleFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAxisTitleFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitleFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFontSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitleFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitleFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartFontSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFontSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabels:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'format'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartDataLabelsSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabels:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabels:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartDataLabelsSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartDataLabelsSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'fill', 'font'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'fill', 'font'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartDataLabelFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartDataLabelFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartDataLabelFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFill:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literal('id')).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFillSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFill:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFill:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartFillSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFillSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFillMicrosoftGraphClear:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFillMicrosoftGraphSetSolidColor:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            color: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFontSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartFontSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFontSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'fill', 'font'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'fill', 'font'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAreaFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartAreaFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartAreaFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFill:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literal('id')).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFillSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFill:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFill:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartFillSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFillSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFillMicrosoftGraphClear:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFillMicrosoftGraphSetSolidColor:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            color: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFontSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartFontSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFontSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegend:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'overlay', 'position', 'visible', 'format']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'format'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartLegendSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegend:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegend:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartLegendSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartLegendSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'fill', 'font'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'fill', 'font'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartLegendFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartLegendFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartLegendFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFill:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literal('id')).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFillSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFill:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFill:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartFillSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFillSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFillMicrosoftGraphClear:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFillMicrosoftGraphSetSolidColor:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            color: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFontSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartFontSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFontSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdMicrosoftGraphImage:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({ value: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdMicrosoftGraphImageWidthWidth:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            width: Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({ value: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdMicrosoftGraphImageWidthWidthHeightHeight:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            width: Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
            height: Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({ value: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdMicrosoftGraphImageWidthWidthHeightHeightFittingModeFittingMode:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            width: Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
            height: Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
            fittingMode: Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({ value: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdMicrosoftGraphSetData:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            seriesBy: Schema.optionalKey(Schema.String),
            sourceData: Schema.optionalKey(
              Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdMicrosoftGraphSetPosition:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            endCell: Schema.optionalKey(
              Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
            ),
            startCell: Schema.optionalKey(
              Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeries:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $top: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $skip: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
            $count: Schema.optionalKey(Schema.Boolean),
            $orderby: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'id desc', 'name', 'name desc'])).check(
                Schema.isUnique(),
              ),
            ),
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'name', 'format', 'points'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'format', 'points'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartSeriesCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeries:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartSeriesSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartSeriesSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesMicrosoftGraphCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            value: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            index: Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookChartSeriesSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'name', 'format', 'points'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'format', 'points'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartSeriesSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
            body: MicrosoftGraphWorkbookChartSeriesSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartSeriesSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'fill', 'line'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'fill', 'line'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartSeriesFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
            body: MicrosoftGraphWorkbookChartSeriesFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartSeriesFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatFill:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literal('id')).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFillSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatFill:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatFill:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
            body: MicrosoftGraphWorkbookChartFillSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFillSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatFillMicrosoftGraphClear:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatFillMicrosoftGraphSetSolidColor:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
            color: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'color'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartLineFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatLine:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
            body: MicrosoftGraphWorkbookChartLineFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartLineFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPoints:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
            $top: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $skip: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
            $count: Schema.optionalKey(Schema.Boolean),
            $orderby: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'id desc', 'value', 'value desc'])).check(
                Schema.isUnique(),
              ),
            ),
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'value', 'format'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'format'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartPointCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPoints:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
            body: MicrosoftGraphWorkbookChartPointSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartPointSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsMicrosoftGraphCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            value: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
            index: Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookChartPointSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
            'workbookChartPoint-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'value', 'format'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'format'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartPointSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
            'workbookChartPoint-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
            'workbookChartPoint-id': Schema.String,
            body: MicrosoftGraphWorkbookChartPointSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartPointSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
            'workbookChartPoint-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'fill'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'fill'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartPointFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
            'workbookChartPoint-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
            'workbookChartPoint-id': Schema.String,
            body: MicrosoftGraphWorkbookChartPointFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartPointFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormatFill:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
            'workbookChartPoint-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literal('id')).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFillSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormatFill:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
            'workbookChartPoint-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormatFill:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
            'workbookChartPoint-id': Schema.String,
            body: MicrosoftGraphWorkbookChartFillSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFillSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormatFillMicrosoftGraphClear:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
            'workbookChartPoint-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormatFillMicrosoftGraphSetSolidColor:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            'workbookChartSeries-id': Schema.String,
            'workbookChartPoint-id': Schema.String,
            color: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitle:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'overlay', 'text', 'visible', 'format'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'format'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartTitleSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitle:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitle:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartTitleSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartTitleSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'fill', 'font'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'fill', 'font'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartTitleFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartTitleFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartTitleFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFill:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literal('id')).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFillSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFill:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFill:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartFillSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFillSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFillMicrosoftGraphClear:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFillMicrosoftGraphSetSolidColor:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            color: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'bold', 'color', 'italic', 'name', 'size', 'underline']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFontSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFont:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            body: MicrosoftGraphWorkbookChartFontSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookChartFontSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdWorksheet:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookChart-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['*', 'charts', 'names', 'pivotTables', 'protection', 'tables']),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookWorksheetSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdMicrosoftGraphCellRowRowColumnColumn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            row: Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
            column: Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookRangeSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdMicrosoftGraphRange:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookRangeSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdMicrosoftGraphRangeAddressAddress:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            address: Schema.NullOr(Schema.String),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookRangeSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdMicrosoftGraphUsedRange:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookRangeSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdMicrosoftGraphUsedRangeValuesOnlyValuesOnly:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            valuesOnly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookRangeSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookWorksheet-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'comment',
                'name',
                'scope',
                'type',
                'value',
                'visible',
                'worksheet',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'worksheet'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookNamedItemCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookWorksheet-id': Schema.String,
          body: MicrosoftGraphWorkbookNamedItemSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookNamedItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookWorksheet-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesMicrosoftGraphAdd:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            comment: Schema.optionalKey(Schema.NullOr(Schema.String)),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            reference: Schema.optionalKey(
              Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookNamedItemSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesMicrosoftGraphAddFormulaLocal:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            comment: Schema.optionalKey(Schema.NullOr(Schema.String)),
            formula: Schema.optionalKey(Schema.NullOr(Schema.String)),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookNamedItemSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesWorkbookNamedItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookNamedItem-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'comment',
                  'name',
                  'scope',
                  'type',
                  'value',
                  'visible',
                  'worksheet',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'worksheet'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookNamedItemSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesWorkbookNamedItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookNamedItem-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesWorkbookNamedItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookNamedItem-id': Schema.String,
            body: MicrosoftGraphWorkbookNamedItemSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookNamedItemSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesWorkbookNamedItemIdMicrosoftGraphRange:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookNamedItem-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookRangeSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesWorkbookNamedItemIdWorksheet:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookNamedItem-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['*', 'charts', 'names', 'pivotTables', 'protection', 'tables']),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookWorksheetSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookWorksheet-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'id desc', 'name', 'name desc'])).check(
              Schema.isUnique(),
            ),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'name', 'worksheet'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'worksheet'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookPivotTableCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookWorksheet-id': Schema.String,
          body: MicrosoftGraphWorkbookPivotTableSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookPivotTableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTablesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookWorksheet-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTablesMicrosoftGraphRefreshAll:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTablesWorkbookPivotTableId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookPivotTable-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'name', 'worksheet'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'worksheet'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookPivotTableSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTablesWorkbookPivotTableId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookPivotTable-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTablesWorkbookPivotTableId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookPivotTable-id': Schema.String,
            body: MicrosoftGraphWorkbookPivotTableSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookPivotTableSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTablesWorkbookPivotTableIdMicrosoftGraphRefresh:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookPivotTable-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTablesWorkbookPivotTableIdWorksheet:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookPivotTable-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['*', 'charts', 'names', 'pivotTables', 'protection', 'tables']),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookWorksheetSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdProtection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookWorksheet-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'options', 'protected'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookWorksheetProtectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdProtection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookWorksheet-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdProtection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookWorksheet-id': Schema.String,
          body: MicrosoftGraphWorkbookWorksheetProtectionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookWorksheetProtectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdProtectionMicrosoftGraphProtect:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            options: Schema.optionalKey(
              Schema.Union([
                MicrosoftGraphWorkbookWorksheetProtectionOptionsSchema,
                Schema.NullOr(Schema.Struct({})),
              ]),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdProtectionMicrosoftGraphUnprotect:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookWorksheet-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'columns', 'rows', 'sort', 'worksheet'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookWorksheet-id': Schema.String,
          body: MicrosoftGraphWorkbookTableSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          'workbookWorksheet-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesMicrosoftGraphAdd:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            address: Schema.optionalKey(Schema.NullOr(Schema.String)),
            hasHeaders: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookTableSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesMicrosoftGraphCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            value: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            index: Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookTableSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'columns', 'rows', 'sort', 'worksheet'])).check(
                Schema.isUnique(),
              ),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            body: MicrosoftGraphWorkbookTableSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumns:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            $top: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $skip: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
            $count: Schema.optionalKey(Schema.Boolean),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'id desc',
                  'index',
                  'index desc',
                  'name',
                  'name desc',
                  'values',
                  'values desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'index', 'name', 'values', 'filter'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'filter'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableColumnCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumns:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            body: MicrosoftGraphWorkbookTableColumnSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableColumnSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsMicrosoftGraphAdd:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            index: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isInt32(),
                  Schema.isGreaterThanOrEqualTo(-2147483648),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
              ),
            ),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            values: Schema.optionalKey(
              Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookTableColumnSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsMicrosoftGraphCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            value: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            index: Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookTableColumnSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'index', 'name', 'values', 'filter'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'filter'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableColumnSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            body: MicrosoftGraphWorkbookTableColumnSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableColumnSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilter:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'criteria'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookFilterSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilter:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilter:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            body: MicrosoftGraphWorkbookFilterSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookFilterSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApply:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            criteria: Schema.optionalKey(
              Schema.Union([
                MicrosoftGraphWorkbookFilterCriteriaSchema,
                Schema.NullOr(Schema.Struct({})),
              ]),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyBottomItemsFilter:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            count: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyBottomPercentFilter:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            percent: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyCellColorFilter:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            color: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyCustomFilter:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            criteria1: Schema.optionalKey(Schema.NullOr(Schema.String)),
            criteria2: Schema.optionalKey(Schema.NullOr(Schema.String)),
            oper: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyDynamicFilter:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            criteria: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyFontColorFilter:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            color: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyIconFilter:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            icon: Schema.optionalKey(
              Schema.Union([MicrosoftGraphWorkbookIconSchema, Schema.NullOr(Schema.Struct({}))]),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyTopItemsFilter:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            count: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyTopPercentFilter:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            percent: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyValuesFilter:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
            values: Schema.optionalKey(
              Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphClear:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphDataBodyRange:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookRangeSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphHeaderRowRange:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookRangeSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphRange:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookRangeSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphTotalRowRange:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableColumn-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookRangeSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphClearFilters:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphConvertToRange:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookRangeSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphDataBodyRange:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookRangeSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphHeaderRowRange:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookRangeSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphRange:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookRangeSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphReapplyFilters:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphTotalRowRange:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookRangeSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRows:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            $top: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $skip: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
            $count: Schema.optionalKey(Schema.Boolean),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'id desc', 'index', 'index desc', 'values', 'values desc']),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'index', 'values'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableRowCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRows:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            body: MicrosoftGraphWorkbookTableRowSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableRowSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsMicrosoftGraphAdd:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            index: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isInt32(),
                  Schema.isGreaterThanOrEqualTo(-2147483648),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
              ),
            ),
            values: Schema.optionalKey(
              Schema.Union([MicrosoftGraphJsonSchema, Schema.NullOr(Schema.Struct({}))]),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookTableRowSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsMicrosoftGraphCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            value: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            index: Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookTableRowSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsWorkbookTableRowId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableRow-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'index', 'values'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableRowSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsWorkbookTableRowId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableRow-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsWorkbookTableRowId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableRow-id': Schema.String,
            body: MicrosoftGraphWorkbookTableRowSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableRowSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsWorkbookTableRowIdMicrosoftGraphRange:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            'workbookTableRow-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphWorkbookRangeSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdSort:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'fields', 'matchCase', 'method'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableSortSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdSort:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdSort:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            body: MicrosoftGraphWorkbookTableSortSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookTableSortSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdSortMicrosoftGraphApply:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            fields: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphWorkbookSortFieldSchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
              ),
            ),
            matchCase: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
            method: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdSortMicrosoftGraphClear:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdSortMicrosoftGraphReapply:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdWorksheet:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'driveItem-id': Schema.String,
            'workbookWorksheet-id': Schema.String,
            'workbookTable-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['*', 'charts', 'names', 'pivotTables', 'protection', 'tables']),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkbookWorksheetSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdList: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'drive-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, body: MicrosoftGraphListSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListColumns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'sourceColumn'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphColumnDefinitionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListColumns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, body: MicrosoftGraphColumnDefinitionSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphColumnDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListColumnsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListColumnsColumnDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'columnDefinition-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'sourceColumn'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphColumnDefinitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListColumnsColumnDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'columnDefinition-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListColumnsColumnDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'columnDefinition-id': Schema.String,
          body: MicrosoftGraphColumnDefinitionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphColumnDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListColumnsColumnDefinitionIdSourceColumn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'columnDefinition-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'sourceColumn'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphColumnDefinitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'base',
                'baseTypes',
                'columnLinks',
                'columnPositions',
                'columns',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphContentTypeCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, body: MicrosoftGraphContentTypeSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphContentTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesMicrosoftGraphAddCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          contentType: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphContentTypeSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesMicrosoftGraphAddCopyFromContentTypeHub: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          contentTypeId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphContentTypeSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesMicrosoftGraphGetCompatibleHubContentTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([MicrosoftGraphContentTypeSchema, Schema.NullOr(Schema.Struct({}))]),
              ),
            ),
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'contentType-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'base',
                'baseTypes',
                'columnLinks',
                'columnPositions',
                'columns',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphContentTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListContentTypesContentTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'contentType-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListContentTypesContentTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'contentType-id': Schema.String,
          body: MicrosoftGraphContentTypeSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphContentTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdBase: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'contentType-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'base',
                'baseTypes',
                'columnLinks',
                'columnPositions',
                'columns',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphContentTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdBaseTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'contentType-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'base',
                'baseTypes',
                'columnLinks',
                'columnPositions',
                'columns',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphContentTypeCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdBaseTypesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'contentType-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdBaseTypesContentTypeId1: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'contentType-id': Schema.String,
          'contentType-id1': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'base',
                'baseTypes',
                'columnLinks',
                'columnPositions',
                'columns',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphContentTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'contentType-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'id desc', 'name', 'name desc'])).check(
              Schema.isUnique(),
            ),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'name'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphColumnLinkCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesContentTypeIdColumnLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'contentType-id': Schema.String,
          body: MicrosoftGraphColumnLinkSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphColumnLinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnLinksCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'contentType-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'contentType-id': Schema.String,
          'columnLink-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'name'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphColumnLinkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'contentType-id': Schema.String,
          'columnLink-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'contentType-id': Schema.String,
          'columnLink-id': Schema.String,
          body: MicrosoftGraphColumnLinkSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphColumnLinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnPositions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'contentType-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'sourceColumn'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphColumnDefinitionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnPositionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'contentType-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnPositionsColumnDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'contentType-id': Schema.String,
          'columnDefinition-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'sourceColumn'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphColumnDefinitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'contentType-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'sourceColumn'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphColumnDefinitionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesContentTypeIdColumns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'contentType-id': Schema.String,
          body: MicrosoftGraphColumnDefinitionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphColumnDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'contentType-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'contentType-id': Schema.String,
          'columnDefinition-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'sourceColumn'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphColumnDefinitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'contentType-id': Schema.String,
          'columnDefinition-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'contentType-id': Schema.String,
          'columnDefinition-id': Schema.String,
          body: MicrosoftGraphColumnDefinitionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphColumnDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnsColumnDefinitionIdSourceColumn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'contentType-id': Schema.String,
          'columnDefinition-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'sourceColumn'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphColumnDefinitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesContentTypeIdMicrosoftGraphAssociateWithHubSites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'contentType-id': Schema.String,
          hubSiteUrls: Schema.optionalKey(Schema.Array(Schema.String)),
          propagateToExistingLists: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesContentTypeIdMicrosoftGraphCopyToDefaultContentLocation:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'contentType-id': Schema.String,
            destinationFileName: Schema.optionalKey(Schema.NullOr(Schema.String)),
            sourceFile: Schema.optionalKey(MicrosoftGraphItemReferenceSchema),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdListContentTypesContentTypeIdMicrosoftGraphIsPublished: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'contentType-id': Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesContentTypeIdMicrosoftGraphPublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'contentType-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesContentTypeIdMicrosoftGraphUnpublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'contentType-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListDrive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDriveSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'createdByUser',
                'lastModifiedByUser',
                'analytics',
                'documentSetVersions',
                'driveItem',
                'fields',
                'versions',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphListItemCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, body: MicrosoftGraphListItemSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphListItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'listItem-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'createdByUser',
                'lastModifiedByUser',
                'analytics',
                'documentSetVersions',
                'driveItem',
                'fields',
                'versions',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphListItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListItemsListItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'listItem-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListItemsListItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'listItem-id': Schema.String,
          body: MicrosoftGraphListItemSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphListItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'listItem-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'allTime', 'itemActivityStats', 'lastSevenDays']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'allTime', 'itemActivityStats', 'lastSevenDays']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphItemAnalyticsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdDocumentSetVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'listItem-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'fields'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDocumentSetVersionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListItemsListItemIdDocumentSetVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'listItem-id': Schema.String,
          body: MicrosoftGraphDocumentSetVersionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDocumentSetVersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdDocumentSetVersionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'listItem-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'listItem-id': Schema.String,
          'documentSetVersion-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'fields'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDocumentSetVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'listItem-id': Schema.String,
          'documentSetVersion-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'listItem-id': Schema.String,
          'documentSetVersion-id': Schema.String,
          body: MicrosoftGraphDocumentSetVersionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDocumentSetVersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionIdMicrosoftGraphRestore:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'listItem-id': Schema.String,
            'documentSetVersion-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdListItemsListItemIdDriveItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'listItem-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDriveItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdDriveItemContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'listItem-id': Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdListItemsListItemIdDriveItemContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'listItem-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'listItem-id': Schema.String,
          $select: Schema.optionalKey(Schema.Array(Schema.Literal('id')).check(Schema.isUnique())),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphFieldValueSetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListItemsListItemIdFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'listItem-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListItemsListItemIdFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'listItem-id': Schema.String,
          body: MicrosoftGraphFieldValueSetSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphFieldValueSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdMicrosoftGraphGetActivitiesByInterval: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'listItem-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphItemActivityStatSchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
              ),
            ),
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdMicrosoftGraphGetActivitiesByIntervalStartDateTimeStartDateTimeEndDateTimeEndDateTimeIntervalInterval:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'listItem-id': Schema.String,
            startDateTime: Schema.NullOr(Schema.String),
            endDateTime: Schema.NullOr(Schema.String),
            interval: Schema.NullOr(Schema.String),
            $top: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $skip: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
            $count: Schema.optionalKey(Schema.Boolean),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = BaseCollectionPaginationCountResponseSchema
            const M1 = Schema.Struct({
              value: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    MicrosoftGraphItemActivityStatSchema,
                    Schema.NullOr(Schema.Struct({})),
                  ]),
                ),
              ),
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
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdListItemsListItemIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'listItem-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'publication',
                'publication desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'publication',
                'fields',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'fields'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphListItemVersionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListItemsListItemIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'listItem-id': Schema.String,
          body: MicrosoftGraphListItemVersionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphListItemVersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdVersionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'listItem-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdVersionsListItemVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'listItem-id': Schema.String,
          'listItemVersion-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'publication',
                'fields',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'fields'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphListItemVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListItemsListItemIdVersionsListItemVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'listItem-id': Schema.String,
          'listItemVersion-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListItemsListItemIdVersionsListItemVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'listItem-id': Schema.String,
          'listItemVersion-id': Schema.String,
          body: MicrosoftGraphListItemVersionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphListItemVersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdVersionsListItemVersionIdFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'listItem-id': Schema.String,
          'listItemVersion-id': Schema.String,
          $select: Schema.optionalKey(Schema.Array(Schema.Literal('id')).check(Schema.isUnique())),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphFieldValueSetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListItemsListItemIdVersionsListItemVersionIdFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'listItem-id': Schema.String,
          'listItemVersion-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListItemsListItemIdVersionsListItemVersionIdFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'listItem-id': Schema.String,
          'listItemVersion-id': Schema.String,
          body: MicrosoftGraphFieldValueSetSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphFieldValueSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListItemsListItemIdVersionsListItemVersionIdMicrosoftGraphRestoreVersion:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'drive-id': Schema.String,
            'listItem-id': Schema.String,
            'listItemVersion-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdListOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphRichLongRunningOperationCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          body: MicrosoftGraphRichLongRunningOperationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRichLongRunningOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListOperationsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListOperationsRichLongRunningOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'richLongRunningOperation-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRichLongRunningOperationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListOperationsRichLongRunningOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'richLongRunningOperation-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListOperationsRichLongRunningOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'richLongRunningOperation-id': Schema.String,
          body: MicrosoftGraphRichLongRunningOperationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRichLongRunningOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSubscriptionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, body: MicrosoftGraphSubscriptionSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListSubscriptionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'subscription-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSubscriptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdListSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'subscription-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'subscription-id': Schema.String,
          body: MicrosoftGraphSubscriptionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListSubscriptionsSubscriptionIdMicrosoftGraphReauthorize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'subscription-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdMicrosoftGraphRecent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([MicrosoftGraphDriveItemSchema, Schema.NullOr(Schema.Struct({}))]),
              ),
            ),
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdMicrosoftGraphSearchQQ: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          q: Schema.NullOr(Schema.String),
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([MicrosoftGraphDriveItemSchema, Schema.NullOr(Schema.Struct({}))]),
              ),
            ),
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdMicrosoftGraphSharedWithMe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([MicrosoftGraphDriveItemSchema, Schema.NullOr(Schema.Struct({}))]),
              ),
            ),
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdRoot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDriveItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdRootContent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'drive-id': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdRootContent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'drive-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdSpecial: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDriveItemCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdSpecialCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdSpecialDriveItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'drive-id': Schema.String,
          'driveItem-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDriveItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdSpecialDriveItemIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdSpecialDriveItemIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'drive-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
