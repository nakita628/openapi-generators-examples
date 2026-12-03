import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
              'owner',
              'owner desc',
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemId: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSharedDriveItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSharesSharedDriveItemId: t.procedure
    .input(z.object({ 'sharedDriveItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemId: t.procedure
    .input(
      z.object({ 'sharedDriveItem-id': z.string(), body: MicrosoftGraphSharedDriveItemSchema }),
    )
    .output(MicrosoftGraphSharedDriveItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdDriveItem: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  getSharesSharedDriveItemIdDriveItemContent: t.procedure
    .input(z.object({ 'sharedDriveItem-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSharesSharedDriveItemIdDriveItemContent: t.procedure
    .input(z.object({ 'sharedDriveItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdItems: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  getSharesSharedDriveItemIdItemsCount: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdItemsDriveItemId: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  getSharesSharedDriveItemIdItemsDriveItemIdContent: t.procedure
    .input(z.object({ 'sharedDriveItem-id': z.string(), 'driveItem-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSharesSharedDriveItemIdItemsDriveItemIdContent: t.procedure
    .input(z.object({ 'sharedDriveItem-id': z.string(), 'driveItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdList: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  deleteSharesSharedDriveItemIdList: t.procedure
    .input(z.object({ 'sharedDriveItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdList: t.procedure
    .input(z.object({ 'sharedDriveItem-id': z.string(), body: MicrosoftGraphListSchema }))
    .output(MicrosoftGraphListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListColumns: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  postSharesSharedDriveItemIdListColumns: t.procedure
    .input(
      z.object({ 'sharedDriveItem-id': z.string(), body: MicrosoftGraphColumnDefinitionSchema }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListColumnsCount: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListColumnsColumnDefinitionId: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  deleteSharesSharedDriveItemIdListColumnsColumnDefinitionId: t.procedure
    .input(z.object({ 'sharedDriveItem-id': z.string(), 'columnDefinition-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListColumnsColumnDefinitionId: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        'columnDefinition-id': z.string(),
        body: MicrosoftGraphColumnDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListColumnsColumnDefinitionIdSourceColumn: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  getSharesSharedDriveItemIdListContentTypes: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  postSharesSharedDriveItemIdListContentTypes: t.procedure
    .input(z.object({ 'sharedDriveItem-id': z.string(), body: MicrosoftGraphContentTypeSchema }))
    .output(MicrosoftGraphContentTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesCount: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListContentTypesMicrosoftGraphAddCopy: t.procedure
    .input(z.object({ 'sharedDriveItem-id': z.string(), contentType: z.string().exactOptional() }))
    .output(z.union([MicrosoftGraphContentTypeSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListContentTypesMicrosoftGraphAddCopyFromContentTypeHub: t.procedure
    .input(
      z.object({ 'sharedDriveItem-id': z.string(), contentTypeId: z.string().exactOptional() }),
    )
    .output(z.union([MicrosoftGraphContentTypeSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesMicrosoftGraphGetCompatibleHubContentTypes: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  getSharesSharedDriveItemIdListContentTypesContentTypeId: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  deleteSharesSharedDriveItemIdListContentTypesContentTypeId: t.procedure
    .input(z.object({ 'sharedDriveItem-id': z.string(), 'contentType-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListContentTypesContentTypeId: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        'contentType-id': z.string(),
        body: MicrosoftGraphContentTypeSchema,
      }),
    )
    .output(MicrosoftGraphContentTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdBase: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  getSharesSharedDriveItemIdListContentTypesContentTypeIdBaseTypes: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  getSharesSharedDriveItemIdListContentTypesContentTypeIdBaseTypesCount: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        'contentType-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdBaseTypesContentTypeId1: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinks: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  postSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinks: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        'contentType-id': z.string(),
        body: MicrosoftGraphColumnLinkSchema,
      }),
    )
    .output(MicrosoftGraphColumnLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinksCount: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        'contentType-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  deleteSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        'contentType-id': z.string(),
        'columnLink-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        'contentType-id': z.string(),
        'columnLink-id': z.string(),
        body: MicrosoftGraphColumnLinkSchema,
      }),
    )
    .output(MicrosoftGraphColumnLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnPositions: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnPositionsCount: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        'contentType-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnPositionsColumnDefinitionId:
    t.procedure
      .input(
        z.object({
          'sharedDriveItem-id': z.string(),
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
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumns: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  postSharesSharedDriveItemIdListContentTypesContentTypeIdColumns: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        'contentType-id': z.string(),
        body: MicrosoftGraphColumnDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnsCount: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        'contentType-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  deleteSharesSharedDriveItemIdListContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        'contentType-id': z.string(),
        'columnDefinition-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        'contentType-id': z.string(),
        'columnDefinition-id': z.string(),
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
        z.object({
          'sharedDriveItem-id': z.string(),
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
  postSharesSharedDriveItemIdListContentTypesContentTypeIdMicrosoftGraphAssociateWithHubSites:
    t.procedure
      .input(
        z.object({
          'sharedDriveItem-id': z.string(),
          'contentType-id': z.string(),
          hubSiteUrls: z.array(z.string()).exactOptional(),
          propagateToExistingLists: z.boolean().nullable().default(false).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSharesSharedDriveItemIdListContentTypesContentTypeIdMicrosoftGraphCopyToDefaultContentLocation:
    t.procedure
      .input(
        z.object({
          'sharedDriveItem-id': z.string(),
          'contentType-id': z.string(),
          destinationFileName: z.string().nullable().exactOptional(),
          sourceFile: MicrosoftGraphItemReferenceSchema.exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdMicrosoftGraphIsPublished: t.procedure
    .input(z.object({ 'sharedDriveItem-id': z.string(), 'contentType-id': z.string() }))
    .output(z.object({ value: z.boolean().default(false).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListContentTypesContentTypeIdMicrosoftGraphPublish: t.procedure
    .input(z.object({ 'sharedDriveItem-id': z.string(), 'contentType-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListContentTypesContentTypeIdMicrosoftGraphUnpublish: t.procedure
    .input(z.object({ 'sharedDriveItem-id': z.string(), 'contentType-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListDrive: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  getSharesSharedDriveItemIdListItems: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  postSharesSharedDriveItemIdListItems: t.procedure
    .input(z.object({ 'sharedDriveItem-id': z.string(), body: MicrosoftGraphListItemSchema }))
    .output(MicrosoftGraphListItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsCount: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemId: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  deleteSharesSharedDriveItemIdListItemsListItemId: t.procedure
    .input(z.object({ 'sharedDriveItem-id': z.string(), 'listItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListItemsListItemId: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        'listItem-id': z.string(),
        body: MicrosoftGraphListItemSchema,
      }),
    )
    .output(MicrosoftGraphListItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdAnalytics: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  getSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersions: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  postSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersions: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        'listItem-id': z.string(),
        body: MicrosoftGraphDocumentSetVersionSchema,
      }),
    )
    .output(MicrosoftGraphDocumentSetVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersionsCount: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        'listItem-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionId: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  deleteSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionId:
    t.procedure
      .input(
        z.object({
          'sharedDriveItem-id': z.string(),
          'listItem-id': z.string(),
          'documentSetVersion-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionId:
    t.procedure
      .input(
        z.object({
          'sharedDriveItem-id': z.string(),
          'listItem-id': z.string(),
          'documentSetVersion-id': z.string(),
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
        z.object({
          'sharedDriveItem-id': z.string(),
          'listItem-id': z.string(),
          'documentSetVersion-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSharesSharedDriveItemIdListItemsListItemIdDriveItem: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  getSharesSharedDriveItemIdListItemsListItemIdDriveItemContent: t.procedure
    .input(z.object({ 'sharedDriveItem-id': z.string(), 'listItem-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSharesSharedDriveItemIdListItemsListItemIdDriveItemContent: t.procedure
    .input(z.object({ 'sharedDriveItem-id': z.string(), 'listItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdFields: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  deleteSharesSharedDriveItemIdListItemsListItemIdFields: t.procedure
    .input(z.object({ 'sharedDriveItem-id': z.string(), 'listItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListItemsListItemIdFields: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        'listItem-id': z.string(),
        body: MicrosoftGraphFieldValueSetSchema,
      }),
    )
    .output(MicrosoftGraphFieldValueSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdMicrosoftGraphGetActivitiesByInterval: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  getSharesSharedDriveItemIdListItemsListItemIdMicrosoftGraphGetActivitiesByIntervalStartDateTimeStartDateTimeEndDateTimeEndDateTimeIntervalInterval:
    t.procedure
      .input(
        z.object({
          'sharedDriveItem-id': z.string(),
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
  getSharesSharedDriveItemIdListItemsListItemIdVersions: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  postSharesSharedDriveItemIdListItemsListItemIdVersions: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        'listItem-id': z.string(),
        body: MicrosoftGraphListItemVersionSchema,
      }),
    )
    .output(MicrosoftGraphListItemVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdVersionsCount: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        'listItem-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionId: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  deleteSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionId: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        'listItem-id': z.string(),
        'listItemVersion-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionId: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        'listItem-id': z.string(),
        'listItemVersion-id': z.string(),
        body: MicrosoftGraphListItemVersionSchema,
      }),
    )
    .output(MicrosoftGraphListItemVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionIdFields: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  deleteSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionIdFields: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        'listItem-id': z.string(),
        'listItemVersion-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionIdFields: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        'listItem-id': z.string(),
        'listItemVersion-id': z.string(),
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
        z.object({
          'sharedDriveItem-id': z.string(),
          'listItem-id': z.string(),
          'listItemVersion-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSharesSharedDriveItemIdListOperations: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  postSharesSharedDriveItemIdListOperations: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        body: MicrosoftGraphRichLongRunningOperationSchema,
      }),
    )
    .output(MicrosoftGraphRichLongRunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListOperationsCount: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListOperationsRichLongRunningOperationId: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  deleteSharesSharedDriveItemIdListOperationsRichLongRunningOperationId: t.procedure
    .input(
      z.object({ 'sharedDriveItem-id': z.string(), 'richLongRunningOperation-id': z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListOperationsRichLongRunningOperationId: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        'richLongRunningOperation-id': z.string(),
        body: MicrosoftGraphRichLongRunningOperationSchema,
      }),
    )
    .output(MicrosoftGraphRichLongRunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListSubscriptions: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  postSharesSharedDriveItemIdListSubscriptions: t.procedure
    .input(z.object({ 'sharedDriveItem-id': z.string(), body: MicrosoftGraphSubscriptionSchema }))
    .output(MicrosoftGraphSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListSubscriptionsCount: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListSubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  deleteSharesSharedDriveItemIdListSubscriptionsSubscriptionId: t.procedure
    .input(z.object({ 'sharedDriveItem-id': z.string(), 'subscription-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListSubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
        'subscription-id': z.string(),
        body: MicrosoftGraphSubscriptionSchema,
      }),
    )
    .output(MicrosoftGraphSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListSubscriptionsSubscriptionIdMicrosoftGraphReauthorize: t.procedure
    .input(z.object({ 'sharedDriveItem-id': z.string(), 'subscription-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItem: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  getSharesSharedDriveItemIdPermission: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  deleteSharesSharedDriveItemIdPermission: t.procedure
    .input(z.object({ 'sharedDriveItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdPermission: t.procedure
    .input(z.object({ 'sharedDriveItem-id': z.string(), body: MicrosoftGraphPermissionSchema }))
    .output(MicrosoftGraphPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdPermissionMicrosoftGraphGrant: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  getSharesSharedDriveItemIdRoot: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
  getSharesSharedDriveItemIdRootContent: t.procedure
    .input(z.object({ 'sharedDriveItem-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSharesSharedDriveItemIdRootContent: t.procedure
    .input(z.object({ 'sharedDriveItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdSite: t.procedure
    .input(
      z.object({
        'sharedDriveItem-id': z.string(),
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSiteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
