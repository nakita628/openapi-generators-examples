import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
                'owner',
                'owner desc',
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphSharedDriveItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShares: t.procedure
    .input(MicrosoftGraphSharedDriveItemSchema)
    .output(MicrosoftGraphSharedDriveItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemId: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
                'driveItem',
                'items',
                'list',
                'listItem',
                'permission',
                'root',
                'site',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSharedDriveItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSharesSharedDriveItemId: t.procedure
    .input(v.object({ 'sharedDriveItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemId: t.procedure
    .input(
      v.object({ 'sharedDriveItem-id': v.string(), body: MicrosoftGraphSharedDriveItemSchema }),
    )
    .output(MicrosoftGraphSharedDriveItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdDriveItem: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  getSharesSharedDriveItemIdDriveItemContent: t.procedure
    .input(v.object({ 'sharedDriveItem-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSharesSharedDriveItemIdDriveItemContent: t.procedure
    .input(v.object({ 'sharedDriveItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdItems: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  getSharesSharedDriveItemIdItemsCount: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdItemsDriveItemId: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  getSharesSharedDriveItemIdItemsDriveItemIdContent: t.procedure
    .input(v.object({ 'sharedDriveItem-id': v.string(), 'driveItem-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSharesSharedDriveItemIdItemsDriveItemIdContent: t.procedure
    .input(v.object({ 'sharedDriveItem-id': v.string(), 'driveItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdList: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  deleteSharesSharedDriveItemIdList: t.procedure
    .input(v.object({ 'sharedDriveItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdList: t.procedure
    .input(v.object({ 'sharedDriveItem-id': v.string(), body: MicrosoftGraphListSchema }))
    .output(MicrosoftGraphListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListColumns: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  postSharesSharedDriveItemIdListColumns: t.procedure
    .input(
      v.object({ 'sharedDriveItem-id': v.string(), body: MicrosoftGraphColumnDefinitionSchema }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListColumnsCount: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListColumnsColumnDefinitionId: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  deleteSharesSharedDriveItemIdListColumnsColumnDefinitionId: t.procedure
    .input(v.object({ 'sharedDriveItem-id': v.string(), 'columnDefinition-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListColumnsColumnDefinitionId: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'columnDefinition-id': v.string(),
        body: MicrosoftGraphColumnDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListColumnsColumnDefinitionIdSourceColumn: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  getSharesSharedDriveItemIdListContentTypes: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  postSharesSharedDriveItemIdListContentTypes: t.procedure
    .input(v.object({ 'sharedDriveItem-id': v.string(), body: MicrosoftGraphContentTypeSchema }))
    .output(MicrosoftGraphContentTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesCount: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListContentTypesMicrosoftGraphAddCopy: t.procedure
    .input(v.object({ 'sharedDriveItem-id': v.string(), contentType: v.optional(v.string()) }))
    .output(v.union([MicrosoftGraphContentTypeSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListContentTypesMicrosoftGraphAddCopyFromContentTypeHub: t.procedure
    .input(v.object({ 'sharedDriveItem-id': v.string(), contentTypeId: v.optional(v.string()) }))
    .output(v.union([MicrosoftGraphContentTypeSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesMicrosoftGraphGetCompatibleHubContentTypes: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  getSharesSharedDriveItemIdListContentTypesContentTypeId: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  deleteSharesSharedDriveItemIdListContentTypesContentTypeId: t.procedure
    .input(v.object({ 'sharedDriveItem-id': v.string(), 'contentType-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListContentTypesContentTypeId: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'contentType-id': v.string(),
        body: MicrosoftGraphContentTypeSchema,
      }),
    )
    .output(MicrosoftGraphContentTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdBase: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  getSharesSharedDriveItemIdListContentTypesContentTypeIdBaseTypes: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  getSharesSharedDriveItemIdListContentTypesContentTypeIdBaseTypesCount: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'contentType-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdBaseTypesContentTypeId1: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinks: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  postSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinks: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'contentType-id': v.string(),
        body: MicrosoftGraphColumnLinkSchema,
      }),
    )
    .output(MicrosoftGraphColumnLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinksCount: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'contentType-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  deleteSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'contentType-id': v.string(),
        'columnLink-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'contentType-id': v.string(),
        'columnLink-id': v.string(),
        body: MicrosoftGraphColumnLinkSchema,
      }),
    )
    .output(MicrosoftGraphColumnLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnPositions: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnPositionsCount: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'contentType-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnPositionsColumnDefinitionId:
    t.procedure
      .input(
        v.object({
          'sharedDriveItem-id': v.string(),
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
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumns: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  postSharesSharedDriveItemIdListContentTypesContentTypeIdColumns: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'contentType-id': v.string(),
        body: MicrosoftGraphColumnDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnsCount: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'contentType-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  deleteSharesSharedDriveItemIdListContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'contentType-id': v.string(),
        'columnDefinition-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'contentType-id': v.string(),
        'columnDefinition-id': v.string(),
        body: MicrosoftGraphColumnDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnsColumnDefinitionIdSourceColumn:
    t.procedure
      .input(
        v.object({
          'sharedDriveItem-id': v.string(),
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
  postSharesSharedDriveItemIdListContentTypesContentTypeIdMicrosoftGraphAssociateWithHubSites:
    t.procedure
      .input(
        v.object({
          'sharedDriveItem-id': v.string(),
          'contentType-id': v.string(),
          hubSiteUrls: v.optional(v.array(v.string())),
          propagateToExistingLists: v.optional(v.nullable(v.boolean()), false),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSharesSharedDriveItemIdListContentTypesContentTypeIdMicrosoftGraphCopyToDefaultContentLocation:
    t.procedure
      .input(
        v.object({
          'sharedDriveItem-id': v.string(),
          'contentType-id': v.string(),
          destinationFileName: v.optional(v.nullable(v.string())),
          sourceFile: v.optional(MicrosoftGraphItemReferenceSchema),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdMicrosoftGraphIsPublished: t.procedure
    .input(v.object({ 'sharedDriveItem-id': v.string(), 'contentType-id': v.string() }))
    .output(v.object({ value: v.optional(v.boolean(), false) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListContentTypesContentTypeIdMicrosoftGraphPublish: t.procedure
    .input(v.object({ 'sharedDriveItem-id': v.string(), 'contentType-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListContentTypesContentTypeIdMicrosoftGraphUnpublish: t.procedure
    .input(v.object({ 'sharedDriveItem-id': v.string(), 'contentType-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListDrive: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  getSharesSharedDriveItemIdListItems: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  postSharesSharedDriveItemIdListItems: t.procedure
    .input(v.object({ 'sharedDriveItem-id': v.string(), body: MicrosoftGraphListItemSchema }))
    .output(MicrosoftGraphListItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsCount: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemId: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  deleteSharesSharedDriveItemIdListItemsListItemId: t.procedure
    .input(v.object({ 'sharedDriveItem-id': v.string(), 'listItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListItemsListItemId: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'listItem-id': v.string(),
        body: MicrosoftGraphListItemSchema,
      }),
    )
    .output(MicrosoftGraphListItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdAnalytics: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  getSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersions: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  postSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersions: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'listItem-id': v.string(),
        body: MicrosoftGraphDocumentSetVersionSchema,
      }),
    )
    .output(MicrosoftGraphDocumentSetVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersionsCount: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'listItem-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionId: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  deleteSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionId:
    t.procedure
      .input(
        v.object({
          'sharedDriveItem-id': v.string(),
          'listItem-id': v.string(),
          'documentSetVersion-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionId:
    t.procedure
      .input(
        v.object({
          'sharedDriveItem-id': v.string(),
          'listItem-id': v.string(),
          'documentSetVersion-id': v.string(),
          body: MicrosoftGraphDocumentSetVersionSchema,
        }),
      )
      .output(MicrosoftGraphDocumentSetVersionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionIdMicrosoftGraphRestore:
    t.procedure
      .input(
        v.object({
          'sharedDriveItem-id': v.string(),
          'listItem-id': v.string(),
          'documentSetVersion-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSharesSharedDriveItemIdListItemsListItemIdDriveItem: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  getSharesSharedDriveItemIdListItemsListItemIdDriveItemContent: t.procedure
    .input(v.object({ 'sharedDriveItem-id': v.string(), 'listItem-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSharesSharedDriveItemIdListItemsListItemIdDriveItemContent: t.procedure
    .input(v.object({ 'sharedDriveItem-id': v.string(), 'listItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdFields: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  deleteSharesSharedDriveItemIdListItemsListItemIdFields: t.procedure
    .input(v.object({ 'sharedDriveItem-id': v.string(), 'listItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListItemsListItemIdFields: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'listItem-id': v.string(),
        body: MicrosoftGraphFieldValueSetSchema,
      }),
    )
    .output(MicrosoftGraphFieldValueSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdMicrosoftGraphGetActivitiesByInterval: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  getSharesSharedDriveItemIdListItemsListItemIdMicrosoftGraphGetActivitiesByIntervalStartDateTimeStartDateTimeEndDateTimeEndDateTimeIntervalInterval:
    t.procedure
      .input(
        v.object({
          'sharedDriveItem-id': v.string(),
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
  getSharesSharedDriveItemIdListItemsListItemIdVersions: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  postSharesSharedDriveItemIdListItemsListItemIdVersions: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'listItem-id': v.string(),
        body: MicrosoftGraphListItemVersionSchema,
      }),
    )
    .output(MicrosoftGraphListItemVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdVersionsCount: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'listItem-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionId: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  deleteSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionId: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'listItem-id': v.string(),
        'listItemVersion-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionId: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'listItem-id': v.string(),
        'listItemVersion-id': v.string(),
        body: MicrosoftGraphListItemVersionSchema,
      }),
    )
    .output(MicrosoftGraphListItemVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionIdFields: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  deleteSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionIdFields: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'listItem-id': v.string(),
        'listItemVersion-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionIdFields: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'listItem-id': v.string(),
        'listItemVersion-id': v.string(),
        body: MicrosoftGraphFieldValueSetSchema,
      }),
    )
    .output(MicrosoftGraphFieldValueSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionIdMicrosoftGraphRestoreVersion:
    t.procedure
      .input(
        v.object({
          'sharedDriveItem-id': v.string(),
          'listItem-id': v.string(),
          'listItemVersion-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSharesSharedDriveItemIdListOperations: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  postSharesSharedDriveItemIdListOperations: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        body: MicrosoftGraphRichLongRunningOperationSchema,
      }),
    )
    .output(MicrosoftGraphRichLongRunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListOperationsCount: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListOperationsRichLongRunningOperationId: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  deleteSharesSharedDriveItemIdListOperationsRichLongRunningOperationId: t.procedure
    .input(
      v.object({ 'sharedDriveItem-id': v.string(), 'richLongRunningOperation-id': v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListOperationsRichLongRunningOperationId: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'richLongRunningOperation-id': v.string(),
        body: MicrosoftGraphRichLongRunningOperationSchema,
      }),
    )
    .output(MicrosoftGraphRichLongRunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListSubscriptions: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  postSharesSharedDriveItemIdListSubscriptions: t.procedure
    .input(v.object({ 'sharedDriveItem-id': v.string(), body: MicrosoftGraphSubscriptionSchema }))
    .output(MicrosoftGraphSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListSubscriptionsCount: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListSubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  deleteSharesSharedDriveItemIdListSubscriptionsSubscriptionId: t.procedure
    .input(v.object({ 'sharedDriveItem-id': v.string(), 'subscription-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListSubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'subscription-id': v.string(),
        body: MicrosoftGraphSubscriptionSchema,
      }),
    )
    .output(MicrosoftGraphSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListSubscriptionsSubscriptionIdMicrosoftGraphReauthorize: t.procedure
    .input(v.object({ 'sharedDriveItem-id': v.string(), 'subscription-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItem: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  getSharesSharedDriveItemIdPermission: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  deleteSharesSharedDriveItemIdPermission: t.procedure
    .input(v.object({ 'sharedDriveItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdPermission: t.procedure
    .input(v.object({ 'sharedDriveItem-id': v.string(), body: MicrosoftGraphPermissionSchema }))
    .output(MicrosoftGraphPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdPermissionMicrosoftGraphGrant: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  getSharesSharedDriveItemIdRoot: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
  getSharesSharedDriveItemIdRootContent: t.procedure
    .input(v.object({ 'sharedDriveItem-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSharesSharedDriveItemIdRootContent: t.procedure
    .input(v.object({ 'sharedDriveItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdSite: t.procedure
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSiteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
