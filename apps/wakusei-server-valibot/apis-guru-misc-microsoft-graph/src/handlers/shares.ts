import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphDriveRecipientSchema,
  MicrosoftGraphItemReferenceSchema,
  MicrosoftGraphSharedDriveItemSchema,
} from '../components'

export const getShares = os
  .route({
    method: 'GET',
    path: '/shares',
    tags: ['shares.sharedDriveItem'],
    summary: 'Accessing shared DriveItems',
    description:
      'Access a shared DriveItem or a collection of shared items by using a **shareId** or sharing URL. To use a sharing URL with this API, your app needs to transform the URL into a sharing token.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postShares = os
  .route({
    method: 'POST',
    path: '/shares',
    tags: ['shares.sharedDriveItem'],
    summary: 'Add new entity to shares',
    successStatus: 201,
  })
  .input(MicrosoftGraphSharedDriveItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesCount = os
  .route({ method: 'GET', path: '/shares/$count', summary: 'Get the number of the resource' })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemId = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}',
    tags: ['shares.sharedDriveItem'],
    summary: 'Accessing shared DriveItems',
    description:
      'Access a shared DriveItem or a collection of shared items by using a **shareId** or sharing URL. To use a sharing URL with this API, your app needs to transform the URL into a sharing token.',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSharesSharedDriveItemId = os
  .route({
    method: 'DELETE',
    path: '/shares/{sharedDriveItem-id}',
    tags: ['shares.sharedDriveItem'],
    summary: 'Delete entity from shares',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSharesSharedDriveItemId = os
  .route({
    method: 'PATCH',
    path: '/shares/{sharedDriveItem-id}',
    tags: ['shares.sharedDriveItem'],
    summary: 'Update entity in shares',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdDriveItem = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/driveItem',
    tags: ['shares.driveItem'],
    summary: 'Accessing shared DriveItems',
    description:
      'Access a shared DriveItem or a collection of shared items by using a **shareId** or sharing URL. To use a sharing URL with this API, your app needs to transform the URL into a sharing token.',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdDriveItemContent = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/driveItem/content',
    tags: ['shares.driveItem'],
    summary: 'Get content for the navigation property driveItem from shares',
    description: 'The content stream, if the item represents a file.',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSharesSharedDriveItemIdDriveItemContent = os
  .route({
    method: 'PUT',
    path: '/shares/{sharedDriveItem-id}/driveItem/content',
    tags: ['shares.driveItem'],
    summary: 'Update content for the navigation property driveItem in shares',
    description: 'The content stream, if the item represents a file.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdItems = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/items',
    tags: ['shares.driveItem'],
    summary: 'Get items from shares',
    description:
      'All driveItems contained in the sharing root. This collection cannot be enumerated.',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdItemsCount = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/items/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdItemsDriveItemId = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/items/{driveItem-id}',
    tags: ['shares.driveItem'],
    summary: 'Get items from shares',
    description:
      'All driveItems contained in the sharing root. This collection cannot be enumerated.',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'driveItem-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdItemsDriveItemIdContent = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/items/{driveItem-id}/content',
    tags: ['shares.driveItem'],
    summary: 'Get content for the navigation property items from shares',
    description: 'The content stream, if the item represents a file.',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string(), 'driveItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSharesSharedDriveItemIdItemsDriveItemIdContent = os
  .route({
    method: 'PUT',
    path: '/shares/{sharedDriveItem-id}/items/{driveItem-id}/content',
    tags: ['shares.driveItem'],
    summary: 'Update content for the navigation property items in shares',
    description: 'The content stream, if the item represents a file.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string(), 'driveItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdList = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list',
    tags: ['shares.list'],
    summary: 'Get list from shares',
    description: 'Used to access the underlying list',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSharesSharedDriveItemIdList = os
  .route({
    method: 'DELETE',
    path: '/shares/{sharedDriveItem-id}/list',
    tags: ['shares.list'],
    summary: 'Delete navigation property list for shares',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSharesSharedDriveItemIdList = os
  .route({
    method: 'PATCH',
    path: '/shares/{sharedDriveItem-id}/list',
    tags: ['shares.list'],
    summary: 'Update the navigation property list in shares',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListColumns = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/columns',
    tags: ['shares.list'],
    summary: 'List columnDefinitions in a list',
    description:
      'Get the collection of columns represented as [columnDefinition][columnDefinition] resources in a [list][list].',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'sourceColumn'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharesSharedDriveItemIdListColumns = os
  .route({
    method: 'POST',
    path: '/shares/{sharedDriveItem-id}/list/columns',
    tags: ['shares.list'],
    summary: 'Create a columnDefinition in a list',
    description:
      'Create a column for a [list][list] with a request that specifies a [columnDefinition][columnDefinition].',
    successStatus: 201,
  })
  .input(v.object({ 'sharedDriveItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListColumnsCount = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/columns/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListColumnsColumnDefinitionId = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/columns/{columnDefinition-id}',
    tags: ['shares.list'],
    summary: 'Get columns from shares',
    description: 'The collection of field definitions for this list.',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'columnDefinition-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'sourceColumn'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSharesSharedDriveItemIdListColumnsColumnDefinitionId = os
  .route({
    method: 'DELETE',
    path: '/shares/{sharedDriveItem-id}/list/columns/{columnDefinition-id}',
    tags: ['shares.list'],
    summary: 'Delete navigation property columns for shares',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string(), 'columnDefinition-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSharesSharedDriveItemIdListColumnsColumnDefinitionId = os
  .route({
    method: 'PATCH',
    path: '/shares/{sharedDriveItem-id}/list/columns/{columnDefinition-id}',
    tags: ['shares.list'],
    summary: 'Update the navigation property columns in shares',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string(), 'columnDefinition-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListColumnsColumnDefinitionIdSourceColumn = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/columns/{columnDefinition-id}/sourceColumn',
    tags: ['shares.list'],
    summary: 'Get sourceColumn from shares',
    description: 'The source column for the content type column.',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'columnDefinition-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'sourceColumn'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListContentTypes = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes',
    tags: ['shares.list'],
    summary: 'List contentTypes in a list',
    description: 'Get the collection of [contentType][contentType] resources in a [list][].',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['*', 'base', 'baseTypes', 'columnLinks', 'columnPositions', 'columns']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharesSharedDriveItemIdListContentTypes = os
  .route({
    method: 'POST',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes',
    tags: ['shares.list'],
    summary: 'Create new navigation property to contentTypes for shares',
    successStatus: 201,
  })
  .input(v.object({ 'sharedDriveItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListContentTypesCount = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharesSharedDriveItemIdListContentTypesMicrosoftGraphAddCopy = os
  .route({
    method: 'POST',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes/microsoft.graph.addCopy',
    tags: ['shares.Actions'],
    summary: 'Invoke action addCopy',
    description:
      'Add a copy of a [content type][contentType] from a [site][site] to a [list][list].',
    successStatus: 201,
  })
  .input(v.object({ 'sharedDriveItem-id': v.string(), contentType: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharesSharedDriveItemIdListContentTypesMicrosoftGraphAddCopyFromContentTypeHub = os
  .route({
    method: 'POST',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes/microsoft.graph.addCopyFromContentTypeHub',
    tags: ['shares.Actions'],
    summary: 'Invoke action addCopyFromContentTypeHub',
    description:
      "Add or sync a copy of a published content type from the content type hub to a target site or a list. This method is part of the content type publishing changes to optimize the syncing of published content types to sites and lists, effectively switching from a 'push everywhere' to 'pull as needed' approach. The method allows users to pull content types directly from the content type hub to a site or list. For more information, see contentType: getCompatibleHubContentTypes and the blog post Syntex Product Updates – August 2021.",
    successStatus: 201,
  })
  .input(v.object({ 'sharedDriveItem-id': v.string(), contentTypeId: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListContentTypesMicrosoftGraphGetCompatibleHubContentTypes =
  os
    .route({
      method: 'GET',
      path: '/shares/{sharedDriveItem-id}/list/contentTypes/microsoft.graph.getCompatibleHubContentTypes()',
      tags: ['shares.Functions'],
      summary: 'Invoke function getCompatibleHubContentTypes',
    })
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListContentTypesContentTypeId = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}',
    tags: ['shares.list'],
    summary: 'Get contentTypes from shares',
    description: 'The collection of content types present in this list.',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'contentType-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['*', 'base', 'baseTypes', 'columnLinks', 'columnPositions', 'columns']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSharesSharedDriveItemIdListContentTypesContentTypeId = os
  .route({
    method: 'DELETE',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}',
    tags: ['shares.list'],
    summary: 'Delete navigation property contentTypes for shares',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string(), 'contentType-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSharesSharedDriveItemIdListContentTypesContentTypeId = os
  .route({
    method: 'PATCH',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}',
    tags: ['shares.list'],
    summary: 'Update the navigation property contentTypes in shares',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string(), 'contentType-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListContentTypesContentTypeIdBase = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}/base',
    tags: ['shares.list'],
    summary: 'Get base from shares',
    description: 'Parent contentType from which this content type is derived.',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'contentType-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['*', 'base', 'baseTypes', 'columnLinks', 'columnPositions', 'columns']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListContentTypesContentTypeIdBaseTypes = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}/baseTypes',
    tags: ['shares.list'],
    summary: 'Get baseTypes from shares',
    description: 'The collection of content types that are ancestors of this content type.',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'contentType-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['*', 'base', 'baseTypes', 'columnLinks', 'columnPositions', 'columns']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListContentTypesContentTypeIdBaseTypesCount = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}/baseTypes/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'contentType-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListContentTypesContentTypeIdBaseTypesContentTypeId1 = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}/baseTypes/{contentType-id1}',
    tags: ['shares.list'],
    summary: 'Get baseTypes from shares',
    description: 'The collection of content types that are ancestors of this content type.',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'contentType-id': v.string(),
      'contentType-id1': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['*', 'base', 'baseTypes', 'columnLinks', 'columnPositions', 'columns']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinks = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}/columnLinks',
    tags: ['shares.list'],
    summary: 'Get columnLinks from shares',
    description: 'The collection of columns that are required by this content type.',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'contentType-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'name', 'name desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'name'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinks = os
  .route({
    method: 'POST',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}/columnLinks',
    tags: ['shares.list'],
    summary: 'Create new navigation property to columnLinks for shares',
    successStatus: 201,
  })
  .input(v.object({ 'sharedDriveItem-id': v.string(), 'contentType-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinksCount = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}/columnLinks/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'contentType-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinksColumnLinkId = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}/columnLinks/{columnLink-id}',
    tags: ['shares.list'],
    summary: 'Get columnLinks from shares',
    description: 'The collection of columns that are required by this content type.',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'contentType-id': v.string(),
      'columnLink-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'name'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinksColumnLinkId = os
  .route({
    method: 'DELETE',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}/columnLinks/{columnLink-id}',
    tags: ['shares.list'],
    summary: 'Delete navigation property columnLinks for shares',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'contentType-id': v.string(),
      'columnLink-id': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinksColumnLinkId = os
  .route({
    method: 'PATCH',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}/columnLinks/{columnLink-id}',
    tags: ['shares.list'],
    summary: 'Update the navigation property columnLinks in shares',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'contentType-id': v.string(),
      'columnLink-id': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnPositions = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}/columnPositions',
    tags: ['shares.list'],
    summary: 'Get columnPositions from shares',
    description: 'Column order information in a content type.',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'contentType-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'sourceColumn'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnPositionsCount = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}/columnPositions/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'contentType-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnPositionsColumnDefinitionId =
  os
    .route({
      method: 'GET',
      path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}/columnPositions/{columnDefinition-id}',
      tags: ['shares.list'],
      summary: 'Get columnPositions from shares',
      description: 'Column order information in a content type.',
    })
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'contentType-id': v.string(),
        'columnDefinition-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'sourceColumn'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListContentTypesContentTypeIdColumns = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}/columns',
    tags: ['shares.list'],
    summary: 'List columnDefinitions in a content type',
    description:
      'Get the collection of columns represented as [columnDefinition][columnDefinition] resources in a [content type][contentType].',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'contentType-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'sourceColumn'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharesSharedDriveItemIdListContentTypesContentTypeIdColumns = os
  .route({
    method: 'POST',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}/columns',
    tags: ['shares.list'],
    summary: 'Create a columnDefinition in a content type',
    description:
      'Add a column to a [content type][contentType] in a site, or a list with a request that specifies a [columnDefinition][columnDefinition].',
    successStatus: 201,
  })
  .input(v.object({ 'sharedDriveItem-id': v.string(), 'contentType-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnsCount = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}/columns/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'contentType-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnsColumnDefinitionId = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}/columns/{columnDefinition-id}',
    tags: ['shares.list'],
    summary: 'Get columns from shares',
    description: 'The collection of column definitions for this contentType.',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'contentType-id': v.string(),
      'columnDefinition-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'sourceColumn'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSharesSharedDriveItemIdListContentTypesContentTypeIdColumnsColumnDefinitionId =
  os
    .route({
      method: 'DELETE',
      path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}/columns/{columnDefinition-id}',
      tags: ['shares.list'],
      summary: 'Delete navigation property columns for shares',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'contentType-id': v.string(),
        'columnDefinition-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSharesSharedDriveItemIdListContentTypesContentTypeIdColumnsColumnDefinitionId = os
  .route({
    method: 'PATCH',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}/columns/{columnDefinition-id}',
    tags: ['shares.list'],
    summary: 'Update the navigation property columns in shares',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'contentType-id': v.string(),
      'columnDefinition-id': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnsColumnDefinitionIdSourceColumn =
  os
    .route({
      method: 'GET',
      path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}/columns/{columnDefinition-id}/sourceColumn',
      tags: ['shares.list'],
      summary: 'Get sourceColumn from shares',
      description: 'The source column for the content type column.',
    })
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'contentType-id': v.string(),
        'columnDefinition-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'sourceColumn'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharesSharedDriveItemIdListContentTypesContentTypeIdMicrosoftGraphAssociateWithHubSites =
  os
    .route({
      method: 'POST',
      path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}/microsoft.graph.associateWithHubSites',
      tags: ['shares.Actions'],
      summary: 'Invoke action associateWithHubSites',
      description:
        'Associate a published [content type][contentType] present in a content type hub with a list of hub sites.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'contentType-id': v.string(),
        hubSiteUrls: v.optional(v.array(v.string())),
        propagateToExistingLists: v.optional(v.optional(v.nullable(v.boolean()), false)),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharesSharedDriveItemIdListContentTypesContentTypeIdMicrosoftGraphCopyToDefaultContentLocation =
  os
    .route({
      method: 'POST',
      path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}/microsoft.graph.copyToDefaultContentLocation',
      tags: ['shares.Actions'],
      summary: 'Invoke action copyToDefaultContentLocation',
      description:
        'Copy a file to a default content location in a [content type][contentType]. The file can then be added as a default file or template via a POST operation.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'contentType-id': v.string(),
        destinationFileName: v.optional(v.nullable(v.string())),
        sourceFile: v.optional(MicrosoftGraphItemReferenceSchema),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListContentTypesContentTypeIdMicrosoftGraphIsPublished = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}/microsoft.graph.isPublished()',
    tags: ['shares.Functions'],
    summary: 'Invoke function isPublished',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string(), 'contentType-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharesSharedDriveItemIdListContentTypesContentTypeIdMicrosoftGraphPublish = os
  .route({
    method: 'POST',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}/microsoft.graph.publish',
    tags: ['shares.Actions'],
    summary: 'Invoke action publish',
    description: 'Publishes a [contentType][] present in the content type hub site.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string(), 'contentType-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharesSharedDriveItemIdListContentTypesContentTypeIdMicrosoftGraphUnpublish = os
  .route({
    method: 'POST',
    path: '/shares/{sharedDriveItem-id}/list/contentTypes/{contentType-id}/microsoft.graph.unpublish',
    tags: ['shares.Actions'],
    summary: 'Invoke action unpublish',
    description: 'Unpublish a [contentType][] from a content type hub site.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string(), 'contentType-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListDrive = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/drive',
    tags: ['shares.list'],
    summary: 'Get drive from shares',
    description:
      'Only present on document libraries. Allows access to the list as a [drive][] resource with [driveItems][driveItem].',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListItems = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/items',
    tags: ['shares.list'],
    summary: 'Enumerate items in a list',
    description: 'Get the collection of [items][item] in a [list][].',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharesSharedDriveItemIdListItems = os
  .route({
    method: 'POST',
    path: '/shares/{sharedDriveItem-id}/list/items',
    tags: ['shares.list'],
    summary: 'Create a new item in a list',
    description: 'Create a new [listItem][] in a [list][].',
    successStatus: 201,
  })
  .input(v.object({ 'sharedDriveItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListItemsCount = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/items/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListItemsListItemId = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}',
    tags: ['shares.list'],
    summary: 'Get items from shares',
    description: 'All items contained in the list.',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'listItem-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSharesSharedDriveItemIdListItemsListItemId = os
  .route({
    method: 'DELETE',
    path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}',
    tags: ['shares.list'],
    summary: 'Delete navigation property items for shares',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string(), 'listItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSharesSharedDriveItemIdListItemsListItemId = os
  .route({
    method: 'PATCH',
    path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}',
    tags: ['shares.list'],
    summary: 'Update the navigation property items in shares',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string(), 'listItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListItemsListItemIdAnalytics = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}/analytics',
    tags: ['shares.list'],
    summary: 'Get analytics from shares',
    description: 'Analytics about the view activities that took place on this item.',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'listItem-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'allTime', 'itemActivityStats', 'lastSevenDays'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'allTime', 'itemActivityStats', 'lastSevenDays'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersions = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}/documentSetVersions',
    tags: ['shares.list'],
    summary: 'List documentSetVersions',
    description: 'Get a list of the versions of a document set item in a list.',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'listItem-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'fields'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersions = os
  .route({
    method: 'POST',
    path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}/documentSetVersions',
    tags: ['shares.list'],
    summary: 'Create documentSetVersion',
    description: 'Create a new version of a document set item in a list.',
    successStatus: 201,
  })
  .input(v.object({ 'sharedDriveItem-id': v.string(), 'listItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersionsCount = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}/documentSetVersions/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'listItem-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionId =
  os
    .route({
      method: 'GET',
      path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}/documentSetVersions/{documentSetVersion-id}',
      tags: ['shares.list'],
      summary: 'Get documentSetVersions from shares',
      description: 'Version information for a document set version created by a user.',
    })
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'listItem-id': v.string(),
        'documentSetVersion-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'fields'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionId =
  os
    .route({
      method: 'DELETE',
      path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}/documentSetVersions/{documentSetVersion-id}',
      tags: ['shares.list'],
      summary: 'Delete navigation property documentSetVersions for shares',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'listItem-id': v.string(),
        'documentSetVersion-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionId =
  os
    .route({
      method: 'PATCH',
      path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}/documentSetVersions/{documentSetVersion-id}',
      tags: ['shares.list'],
      summary: 'Update the navigation property documentSetVersions in shares',
    })
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'listItem-id': v.string(),
        'documentSetVersion-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionIdMicrosoftGraphRestore =
  os
    .route({
      method: 'POST',
      path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}/documentSetVersions/{documentSetVersion-id}/microsoft.graph.restore',
      tags: ['shares.Actions'],
      summary: 'Invoke action restore',
      description: 'Restore a document set version.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'listItem-id': v.string(),
        'documentSetVersion-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListItemsListItemIdDriveItem = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}/driveItem',
    tags: ['shares.list'],
    summary: 'Get driveItem from shares',
    description:
      'For document libraries, the driveItem relationship exposes the listItem as a [driveItem][]',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'listItem-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListItemsListItemIdDriveItemContent = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}/driveItem/content',
    tags: ['shares.list'],
    summary: 'Get content for the navigation property driveItem from shares',
    description: 'The content stream, if the item represents a file.',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string(), 'listItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSharesSharedDriveItemIdListItemsListItemIdDriveItemContent = os
  .route({
    method: 'PUT',
    path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}/driveItem/content',
    tags: ['shares.list'],
    summary: 'Update content for the navigation property driveItem in shares',
    description: 'The content stream, if the item represents a file.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string(), 'listItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListItemsListItemIdFields = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}/fields',
    tags: ['shares.list'],
    summary: 'Get fields from shares',
    description: 'The values of the columns set on this list item.',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'listItem-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('id')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSharesSharedDriveItemIdListItemsListItemIdFields = os
  .route({
    method: 'DELETE',
    path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}/fields',
    tags: ['shares.list'],
    summary: 'Delete navigation property fields for shares',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string(), 'listItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSharesSharedDriveItemIdListItemsListItemIdFields = os
  .route({
    method: 'PATCH',
    path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}/fields',
    tags: ['shares.list'],
    summary: 'Update listItem',
    description: 'Update the properties on a **[listItem][]**.',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string(), 'listItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListItemsListItemIdMicrosoftGraphGetActivitiesByInterval = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}/microsoft.graph.getActivitiesByInterval()',
    tags: ['shares.Functions'],
    summary: 'Invoke function getActivitiesByInterval',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'listItem-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListItemsListItemIdMicrosoftGraphGetActivitiesByIntervalStartDateTimeStartDateTimeEndDateTimeEndDateTimeIntervalInterval =
  os
    .route({
      method: 'GET',
      path: "/shares/{sharedDriveItem-id}/list/items/{listItem-id}/microsoft.graph.getActivitiesByInterval(startDateTime='{startDateTime}',endDateTime='{endDateTime}',interval='{interval}')",
      tags: ['shares.Functions'],
      summary: 'Invoke function getActivitiesByInterval',
    })
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'listItem-id': v.string(),
        startDateTime: v.nullable(v.string()),
        endDateTime: v.nullable(v.string()),
        interval: v.nullable(v.string()),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListItemsListItemIdVersions = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}/versions',
    tags: ['shares.list'],
    summary: 'Listing versions of a ListItem',
    description:
      'SharePoint can be configured to retain the history for list items. Previous versions may be retained for a finite period of time depending on admin settings which may be unique per user or location.',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'listItem-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['id', 'lastModifiedBy', 'lastModifiedDateTime', 'publication', 'fields']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'fields'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharesSharedDriveItemIdListItemsListItemIdVersions = os
  .route({
    method: 'POST',
    path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}/versions',
    tags: ['shares.list'],
    summary: 'Create new navigation property to versions for shares',
    successStatus: 201,
  })
  .input(v.object({ 'sharedDriveItem-id': v.string(), 'listItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListItemsListItemIdVersionsCount = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}/versions/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'listItem-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionId = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}/versions/{listItemVersion-id}',
    tags: ['shares.list'],
    summary: 'Get versions from shares',
    description: 'The list of previous versions of the list item.',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'listItem-id': v.string(),
      'listItemVersion-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['id', 'lastModifiedBy', 'lastModifiedDateTime', 'publication', 'fields']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'fields'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionId = os
  .route({
    method: 'DELETE',
    path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}/versions/{listItemVersion-id}',
    tags: ['shares.list'],
    summary: 'Delete navigation property versions for shares',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'listItem-id': v.string(),
      'listItemVersion-id': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionId = os
  .route({
    method: 'PATCH',
    path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}/versions/{listItemVersion-id}',
    tags: ['shares.list'],
    summary: 'Update the navigation property versions in shares',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'listItem-id': v.string(),
      'listItemVersion-id': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionIdFields = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}/versions/{listItemVersion-id}/fields',
    tags: ['shares.list'],
    summary: 'Get fields from shares',
    description: 'A collection of the fields and values for this version of the list item.',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'listItem-id': v.string(),
      'listItemVersion-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('id')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionIdFields = os
  .route({
    method: 'DELETE',
    path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}/versions/{listItemVersion-id}/fields',
    tags: ['shares.list'],
    summary: 'Delete navigation property fields for shares',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'listItem-id': v.string(),
      'listItemVersion-id': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionIdFields = os
  .route({
    method: 'PATCH',
    path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}/versions/{listItemVersion-id}/fields',
    tags: ['shares.list'],
    summary: 'Update the navigation property fields in shares',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'listItem-id': v.string(),
      'listItemVersion-id': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionIdMicrosoftGraphRestoreVersion =
  os
    .route({
      method: 'POST',
      path: '/shares/{sharedDriveItem-id}/list/items/{listItem-id}/versions/{listItemVersion-id}/microsoft.graph.restoreVersion',
      tags: ['shares.Actions'],
      summary: 'Invoke action restoreVersion',
      description:
        'Restore a previous version of a ListItem to be the current version. This will create a new version with the contents of the previous version, but preserves all existing versions of the item.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'sharedDriveItem-id': v.string(),
        'listItem-id': v.string(),
        'listItemVersion-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListOperations = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/operations',
    tags: ['shares.list'],
    summary: 'Get operations from shares',
    description: 'The collection of long-running operations on the list.',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharesSharedDriveItemIdListOperations = os
  .route({
    method: 'POST',
    path: '/shares/{sharedDriveItem-id}/list/operations',
    tags: ['shares.list'],
    summary: 'Create new navigation property to operations for shares',
    successStatus: 201,
  })
  .input(v.object({ 'sharedDriveItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListOperationsCount = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/operations/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListOperationsRichLongRunningOperationId = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/operations/{richLongRunningOperation-id}',
    tags: ['shares.list'],
    summary: 'Get operations from shares',
    description: 'The collection of long-running operations on the list.',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'richLongRunningOperation-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSharesSharedDriveItemIdListOperationsRichLongRunningOperationId = os
  .route({
    method: 'DELETE',
    path: '/shares/{sharedDriveItem-id}/list/operations/{richLongRunningOperation-id}',
    tags: ['shares.list'],
    summary: 'Delete navigation property operations for shares',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string(), 'richLongRunningOperation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSharesSharedDriveItemIdListOperationsRichLongRunningOperationId = os
  .route({
    method: 'PATCH',
    path: '/shares/{sharedDriveItem-id}/list/operations/{richLongRunningOperation-id}',
    tags: ['shares.list'],
    summary: 'Update the navigation property operations in shares',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string(), 'richLongRunningOperation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListSubscriptions = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/subscriptions',
    tags: ['shares.list'],
    summary: 'Get subscriptions from shares',
    description: 'The set of subscriptions on the list.',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharesSharedDriveItemIdListSubscriptions = os
  .route({
    method: 'POST',
    path: '/shares/{sharedDriveItem-id}/list/subscriptions',
    tags: ['shares.list'],
    summary: 'Create new navigation property to subscriptions for shares',
    successStatus: 201,
  })
  .input(v.object({ 'sharedDriveItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListSubscriptionsCount = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/subscriptions/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListSubscriptionsSubscriptionId = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/list/subscriptions/{subscription-id}',
    tags: ['shares.list'],
    summary: 'Get subscriptions from shares',
    description: 'The set of subscriptions on the list.',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      'subscription-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSharesSharedDriveItemIdListSubscriptionsSubscriptionId = os
  .route({
    method: 'DELETE',
    path: '/shares/{sharedDriveItem-id}/list/subscriptions/{subscription-id}',
    tags: ['shares.list'],
    summary: 'Delete navigation property subscriptions for shares',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string(), 'subscription-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSharesSharedDriveItemIdListSubscriptionsSubscriptionId = os
  .route({
    method: 'PATCH',
    path: '/shares/{sharedDriveItem-id}/list/subscriptions/{subscription-id}',
    tags: ['shares.list'],
    summary: 'Update the navigation property subscriptions in shares',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string(), 'subscription-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharesSharedDriveItemIdListSubscriptionsSubscriptionIdMicrosoftGraphReauthorize =
  os
    .route({
      method: 'POST',
      path: '/shares/{sharedDriveItem-id}/list/subscriptions/{subscription-id}/microsoft.graph.reauthorize',
      tags: ['shares.Actions'],
      summary: 'Invoke action reauthorize',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'sharedDriveItem-id': v.string(), 'subscription-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdListItem = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/listItem',
    tags: ['shares.listItem'],
    summary: 'Get listItem from shares',
    description: 'Used to access the underlying listItem',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdPermission = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/permission',
    tags: ['shares.permission'],
    summary: 'Get permission from shares',
    description: 'Used to access the permission representing the underlying sharing link',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSharesSharedDriveItemIdPermission = os
  .route({
    method: 'DELETE',
    path: '/shares/{sharedDriveItem-id}/permission',
    tags: ['shares.permission'],
    summary: 'Delete navigation property permission for shares',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSharesSharedDriveItemIdPermission = os
  .route({
    method: 'PATCH',
    path: '/shares/{sharedDriveItem-id}/permission',
    tags: ['shares.permission'],
    summary: 'Update the navigation property permission in shares',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharesSharedDriveItemIdPermissionMicrosoftGraphGrant = os
  .route({
    method: 'POST',
    path: '/shares/{sharedDriveItem-id}/permission/microsoft.graph.grant',
    tags: ['shares.Actions'],
    summary: 'Invoke action grant',
    description: 'Grant users access to a link represented by a [permission][].',
    successStatus: 201,
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      recipients: v.optional(
        v.array(v.union([MicrosoftGraphDriveRecipientSchema, v.nullable(v.object({}))])),
      ),
      roles: v.optional(v.array(v.nullable(v.string()))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdRoot = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/root',
    tags: ['shares.driveItem'],
    summary: 'Get root from shares',
    description: 'Used to access the underlying driveItem. Deprecated -- use driveItem instead.',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdRootContent = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/root/content',
    tags: ['shares.driveItem'],
    summary: 'Get content for the navigation property root from shares',
    description: 'The content stream, if the item represents a file.',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSharesSharedDriveItemIdRootContent = os
  .route({
    method: 'PUT',
    path: '/shares/{sharedDriveItem-id}/root/content',
    tags: ['shares.driveItem'],
    summary: 'Update content for the navigation property root in shares',
    description: 'The content stream, if the item represents a file.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'sharedDriveItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesSharedDriveItemIdSite = os
  .route({
    method: 'GET',
    path: '/shares/{sharedDriveItem-id}/site',
    tags: ['shares.site'],
    summary: 'Get site from shares',
    description: 'Used to access the underlying site',
  })
  .input(
    v.object({
      'sharedDriveItem-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
