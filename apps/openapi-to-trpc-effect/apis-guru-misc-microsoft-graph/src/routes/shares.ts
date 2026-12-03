import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphColumnDefinitionCollectionResponseSchema,
  MicrosoftGraphColumnDefinitionSchema,
  MicrosoftGraphColumnLinkCollectionResponseSchema,
  MicrosoftGraphColumnLinkSchema,
  MicrosoftGraphContentTypeCollectionResponseSchema,
  MicrosoftGraphContentTypeSchema,
  MicrosoftGraphDocumentSetVersionCollectionResponseSchema,
  MicrosoftGraphDocumentSetVersionSchema,
  MicrosoftGraphDriveItemCollectionResponseSchema,
  MicrosoftGraphDriveItemSchema,
  MicrosoftGraphDriveRecipientSchema,
  MicrosoftGraphDriveSchema,
  MicrosoftGraphFieldValueSetSchema,
  MicrosoftGraphItemActivityStatSchema,
  MicrosoftGraphItemAnalyticsSchema,
  MicrosoftGraphItemReferenceSchema,
  MicrosoftGraphListItemCollectionResponseSchema,
  MicrosoftGraphListItemSchema,
  MicrosoftGraphListItemVersionCollectionResponseSchema,
  MicrosoftGraphListItemVersionSchema,
  MicrosoftGraphListSchema,
  MicrosoftGraphPermissionSchema,
  MicrosoftGraphRichLongRunningOperationCollectionResponseSchema,
  MicrosoftGraphRichLongRunningOperationSchema,
  MicrosoftGraphSharedDriveItemCollectionResponseSchema,
  MicrosoftGraphSharedDriveItemSchema,
  MicrosoftGraphSiteSchema,
  MicrosoftGraphSubscriptionCollectionResponseSchema,
  MicrosoftGraphSubscriptionSchema,
} from '../components'

const t = initTRPC.create()

export const sharesRouter = t.router({
  getShares: t.procedure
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
                'owner',
                'owner desc',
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
                'owner',
                'createdByUser',
                'lastModifiedByUser',
                'driveItem',
                'items',
                'list',
                'listItem',
                'permission',
                'root',
                'site',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'createdByUser',
                'lastModifiedByUser',
                'driveItem',
                'items',
                'list',
                'listItem',
                'permission',
                'root',
                'site',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSharedDriveItemCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShares: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphSharedDriveItemSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSharedDriveItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesCount: t.procedure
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
  getSharesSharedDriveItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
                'owner',
                'createdByUser',
                'lastModifiedByUser',
                'driveItem',
                'items',
                'list',
                'listItem',
                'permission',
                'root',
                'site',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'createdByUser',
                'lastModifiedByUser',
                'driveItem',
                'items',
                'list',
                'listItem',
                'permission',
                'root',
                'site',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSharedDriveItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSharesSharedDriveItemId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'sharedDriveItem-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          body: MicrosoftGraphSharedDriveItemSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSharedDriveItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdDriveItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  getSharesSharedDriveItemIdDriveItemContent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'sharedDriveItem-id': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSharesSharedDriveItemIdDriveItemContent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'sharedDriveItem-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  getSharesSharedDriveItemIdItemsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdItemsDriveItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  getSharesSharedDriveItemIdItemsDriveItemIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'sharedDriveItem-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSharesSharedDriveItemIdItemsDriveItemIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'sharedDriveItem-id': Schema.String, 'driveItem-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  deleteSharesSharedDriveItemIdList: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'sharedDriveItem-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'sharedDriveItem-id': Schema.String, body: MicrosoftGraphListSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListColumns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  postSharesSharedDriveItemIdListColumns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          body: MicrosoftGraphColumnDefinitionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphColumnDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListColumnsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListColumnsColumnDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  deleteSharesSharedDriveItemIdListColumnsColumnDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          'columnDefinition-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListColumnsColumnDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          'columnDefinition-id': Schema.String,
          body: MicrosoftGraphColumnDefinitionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphColumnDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListColumnsColumnDefinitionIdSourceColumn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  getSharesSharedDriveItemIdListContentTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  postSharesSharedDriveItemIdListContentTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          body: MicrosoftGraphContentTypeSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphContentTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListContentTypesMicrosoftGraphAddCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  postSharesSharedDriveItemIdListContentTypesMicrosoftGraphAddCopyFromContentTypeHub: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  getSharesSharedDriveItemIdListContentTypesMicrosoftGraphGetCompatibleHubContentTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  getSharesSharedDriveItemIdListContentTypesContentTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  deleteSharesSharedDriveItemIdListContentTypesContentTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'sharedDriveItem-id': Schema.String, 'contentType-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListContentTypesContentTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          'contentType-id': Schema.String,
          body: MicrosoftGraphContentTypeSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphContentTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdBase: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  getSharesSharedDriveItemIdListContentTypesContentTypeIdBaseTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  getSharesSharedDriveItemIdListContentTypesContentTypeIdBaseTypesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          'contentType-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdBaseTypesContentTypeId1: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  postSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          'contentType-id': Schema.String,
          body: MicrosoftGraphColumnLinkSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphColumnLinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinksCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          'contentType-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  deleteSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          'contentType-id': Schema.String,
          'columnLink-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnPositions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnPositionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          'contentType-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnPositionsColumnDefinitionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'sharedDriveItem-id': Schema.String,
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
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  postSharesSharedDriveItemIdListContentTypesContentTypeIdColumns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          'contentType-id': Schema.String,
          body: MicrosoftGraphColumnDefinitionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphColumnDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          'contentType-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  deleteSharesSharedDriveItemIdListContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          'contentType-id': Schema.String,
          'columnDefinition-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnsColumnDefinitionIdSourceColumn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'sharedDriveItem-id': Schema.String,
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
  postSharesSharedDriveItemIdListContentTypesContentTypeIdMicrosoftGraphAssociateWithHubSites:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'sharedDriveItem-id': Schema.String,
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
  postSharesSharedDriveItemIdListContentTypesContentTypeIdMicrosoftGraphCopyToDefaultContentLocation:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'sharedDriveItem-id': Schema.String,
            'contentType-id': Schema.String,
            destinationFileName: Schema.optionalKey(Schema.NullOr(Schema.String)),
            sourceFile: Schema.optionalKey(MicrosoftGraphItemReferenceSchema),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdMicrosoftGraphIsPublished: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'sharedDriveItem-id': Schema.String, 'contentType-id': Schema.String }),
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
  postSharesSharedDriveItemIdListContentTypesContentTypeIdMicrosoftGraphPublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'sharedDriveItem-id': Schema.String, 'contentType-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListContentTypesContentTypeIdMicrosoftGraphUnpublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'sharedDriveItem-id': Schema.String, 'contentType-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListDrive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  getSharesSharedDriveItemIdListItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  postSharesSharedDriveItemIdListItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'sharedDriveItem-id': Schema.String, body: MicrosoftGraphListItemSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphListItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  deleteSharesSharedDriveItemIdListItemsListItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'sharedDriveItem-id': Schema.String, 'listItem-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListItemsListItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          'listItem-id': Schema.String,
          body: MicrosoftGraphListItemSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphListItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  getSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  postSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          'listItem-id': Schema.String,
          body: MicrosoftGraphDocumentSetVersionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDocumentSetVersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          'listItem-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  deleteSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'sharedDriveItem-id': Schema.String,
            'listItem-id': Schema.String,
            'documentSetVersion-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'sharedDriveItem-id': Schema.String,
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
  postSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionIdMicrosoftGraphRestore:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'sharedDriveItem-id': Schema.String,
            'listItem-id': Schema.String,
            'documentSetVersion-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSharesSharedDriveItemIdListItemsListItemIdDriveItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  getSharesSharedDriveItemIdListItemsListItemIdDriveItemContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'sharedDriveItem-id': Schema.String, 'listItem-id': Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSharesSharedDriveItemIdListItemsListItemIdDriveItemContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'sharedDriveItem-id': Schema.String, 'listItem-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  deleteSharesSharedDriveItemIdListItemsListItemIdFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'sharedDriveItem-id': Schema.String, 'listItem-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListItemsListItemIdFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          'listItem-id': Schema.String,
          body: MicrosoftGraphFieldValueSetSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphFieldValueSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdMicrosoftGraphGetActivitiesByInterval: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  getSharesSharedDriveItemIdListItemsListItemIdMicrosoftGraphGetActivitiesByIntervalStartDateTimeStartDateTimeEndDateTimeEndDateTimeIntervalInterval:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'sharedDriveItem-id': Schema.String,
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
  getSharesSharedDriveItemIdListItemsListItemIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  postSharesSharedDriveItemIdListItemsListItemIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          'listItem-id': Schema.String,
          body: MicrosoftGraphListItemVersionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphListItemVersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdVersionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          'listItem-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  deleteSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          'listItem-id': Schema.String,
          'listItemVersion-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  getSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionIdFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  deleteSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionIdFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          'listItem-id': Schema.String,
          'listItemVersion-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionIdFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  postSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionIdMicrosoftGraphRestoreVersion:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'sharedDriveItem-id': Schema.String,
            'listItem-id': Schema.String,
            'listItemVersion-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSharesSharedDriveItemIdListOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  postSharesSharedDriveItemIdListOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          body: MicrosoftGraphRichLongRunningOperationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRichLongRunningOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListOperationsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListOperationsRichLongRunningOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  deleteSharesSharedDriveItemIdListOperationsRichLongRunningOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          'richLongRunningOperation-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListOperationsRichLongRunningOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          'richLongRunningOperation-id': Schema.String,
          body: MicrosoftGraphRichLongRunningOperationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRichLongRunningOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  postSharesSharedDriveItemIdListSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          body: MicrosoftGraphSubscriptionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListSubscriptionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  deleteSharesSharedDriveItemIdListSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'sharedDriveItem-id': Schema.String, 'subscription-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          'subscription-id': Schema.String,
          body: MicrosoftGraphSubscriptionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListSubscriptionsSubscriptionIdMicrosoftGraphReauthorize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'sharedDriveItem-id': Schema.String, 'subscription-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  getSharesSharedDriveItemIdPermission: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  deleteSharesSharedDriveItemIdPermission: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'sharedDriveItem-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdPermission: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
          body: MicrosoftGraphPermissionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPermissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdPermissionMicrosoftGraphGrant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  getSharesSharedDriveItemIdRoot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
  getSharesSharedDriveItemIdRootContent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'sharedDriveItem-id': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSharesSharedDriveItemIdRootContent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'sharedDriveItem-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdSite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sharedDriveItem-id': Schema.String,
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
                'error',
                'root',
                'sharepointIds',
                'siteCollection',
                'createdByUser',
                'lastModifiedByUser',
                'analytics',
                'columns',
                'contentTypes',
                'drive',
                'drives',
                'externalColumns',
                'items',
                'lists',
                'operations',
                'permissions',
                'sites',
                'termStore',
                'termStores',
                'onenote',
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
                'columns',
                'contentTypes',
                'drive',
                'drives',
                'externalColumns',
                'items',
                'lists',
                'operations',
                'permissions',
                'sites',
                'termStore',
                'termStores',
                'onenote',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSiteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
