import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphBaseItemCollectionResponseSchema,
  MicrosoftGraphBaseItemSchema,
  MicrosoftGraphColumnDefinitionCollectionResponseSchema,
  MicrosoftGraphColumnDefinitionSchema,
  MicrosoftGraphColumnLinkCollectionResponseSchema,
  MicrosoftGraphColumnLinkSchema,
  MicrosoftGraphContentTypeCollectionResponseSchema,
  MicrosoftGraphContentTypeSchema,
  MicrosoftGraphCopyNotebookModelSchema,
  MicrosoftGraphDocumentSetVersionCollectionResponseSchema,
  MicrosoftGraphDocumentSetVersionSchema,
  MicrosoftGraphDriveCollectionResponseSchema,
  MicrosoftGraphDriveItemSchema,
  MicrosoftGraphDriveRecipientSchema,
  MicrosoftGraphDriveSchema,
  MicrosoftGraphFieldValueSetSchema,
  MicrosoftGraphItemActivityStatSchema,
  MicrosoftGraphItemAnalyticsSchema,
  MicrosoftGraphItemReferenceSchema,
  MicrosoftGraphListCollectionResponseSchema,
  MicrosoftGraphListItemCollectionResponseSchema,
  MicrosoftGraphListItemSchema,
  MicrosoftGraphListItemVersionCollectionResponseSchema,
  MicrosoftGraphListItemVersionSchema,
  MicrosoftGraphListSchema,
  MicrosoftGraphNotebookCollectionResponseSchema,
  MicrosoftGraphNotebookSchema,
  MicrosoftGraphOnenoteOperationCollectionResponseSchema,
  MicrosoftGraphOnenoteOperationSchema,
  MicrosoftGraphOnenotePageCollectionResponseSchema,
  MicrosoftGraphOnenotePagePreviewSchema,
  MicrosoftGraphOnenotePageSchema,
  MicrosoftGraphOnenotePatchContentCommandSchema,
  MicrosoftGraphOnenoteResourceCollectionResponseSchema,
  MicrosoftGraphOnenoteResourceSchema,
  MicrosoftGraphOnenoteSchema,
  MicrosoftGraphOnenoteSectionCollectionResponseSchema,
  MicrosoftGraphOnenoteSectionSchema,
  MicrosoftGraphPermissionCollectionResponseSchema,
  MicrosoftGraphPermissionSchema,
  MicrosoftGraphRecentNotebookSchema,
  MicrosoftGraphRichLongRunningOperationCollectionResponseSchema,
  MicrosoftGraphRichLongRunningOperationSchema,
  MicrosoftGraphSectionGroupCollectionResponseSchema,
  MicrosoftGraphSectionGroupSchema,
  MicrosoftGraphSiteCollectionResponseSchema,
  MicrosoftGraphSiteSchema,
  MicrosoftGraphSubscriptionCollectionResponseSchema,
  MicrosoftGraphSubscriptionSchema,
  MicrosoftGraphTermStoreGroupCollectionResponseSchema,
  MicrosoftGraphTermStoreGroupSchema,
  MicrosoftGraphTermStoreRelationCollectionResponseSchema,
  MicrosoftGraphTermStoreRelationSchema,
  MicrosoftGraphTermStoreSetCollectionResponseSchema,
  MicrosoftGraphTermStoreSetSchema,
  MicrosoftGraphTermStoreStoreCollectionResponseSchema,
  MicrosoftGraphTermStoreStoreSchema,
  MicrosoftGraphTermStoreTermCollectionResponseSchema,
  MicrosoftGraphTermStoreTermSchema,
} from '../components'

const t = initTRPC.create()

export const sitesRouter = t.router({
  getSites: t.procedure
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
                'displayName',
                'displayName desc',
                'error',
                'error desc',
                'root',
                'root desc',
                'sharepointIds',
                'sharepointIds desc',
                'siteCollection',
                'siteCollection desc',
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
          $expand: v.pipe(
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
        }),
      ),
    )
    .output(MicrosoftGraphSiteCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesMicrosoftGraphAdd: t.procedure
    .input(
      v.partial(
        v.object({ value: v.array(v.union([MicrosoftGraphSiteSchema, v.nullable(v.object({}))])) }),
      ),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(
          v.object({
            value: v.array(v.union([MicrosoftGraphSiteSchema, v.nullable(v.object({}))])),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesMicrosoftGraphRemove: t.procedure
    .input(
      v.partial(
        v.object({ value: v.array(v.union([MicrosoftGraphSiteSchema, v.nullable(v.object({}))])) }),
      ),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(
          v.object({
            value: v.array(v.union([MicrosoftGraphSiteSchema, v.nullable(v.object({}))])),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  patchSitesSiteId: t.procedure
    .input(v.object({ 'site-id': v.string(), body: MicrosoftGraphSiteSchema }))
    .output(MicrosoftGraphSiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdAnalytics: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  getSitesSiteIdColumns: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  postSitesSiteIdColumns: t.procedure
    .input(v.object({ 'site-id': v.string(), body: MicrosoftGraphColumnDefinitionSchema }))
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdColumnsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdColumnsColumnDefinitionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  deleteSitesSiteIdColumnsColumnDefinitionId: t.procedure
    .input(v.object({ 'site-id': v.string(), 'columnDefinition-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdColumnsColumnDefinitionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'columnDefinition-id': v.string(),
        body: MicrosoftGraphColumnDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdColumnsColumnDefinitionIdSourceColumn: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  getSitesSiteIdContentTypes: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  postSitesSiteIdContentTypes: t.procedure
    .input(v.object({ 'site-id': v.string(), body: MicrosoftGraphContentTypeSchema }))
    .output(MicrosoftGraphContentTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdContentTypesCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdContentTypesMicrosoftGraphAddCopy: t.procedure
    .input(v.object({ 'site-id': v.string(), contentType: v.optional(v.string()) }))
    .output(v.union([MicrosoftGraphContentTypeSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdContentTypesMicrosoftGraphAddCopyFromContentTypeHub: t.procedure
    .input(v.object({ 'site-id': v.string(), contentTypeId: v.optional(v.string()) }))
    .output(v.union([MicrosoftGraphContentTypeSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdContentTypesMicrosoftGraphGetCompatibleHubContentTypes: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  getSitesSiteIdContentTypesContentTypeId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  deleteSitesSiteIdContentTypesContentTypeId: t.procedure
    .input(v.object({ 'site-id': v.string(), 'contentType-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdContentTypesContentTypeId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'contentType-id': v.string(),
        body: MicrosoftGraphContentTypeSchema,
      }),
    )
    .output(MicrosoftGraphContentTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdContentTypesContentTypeIdBase: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  getSitesSiteIdContentTypesContentTypeIdBaseTypes: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  getSitesSiteIdContentTypesContentTypeIdBaseTypesCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'contentType-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdContentTypesContentTypeIdBaseTypesContentTypeId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  getSitesSiteIdContentTypesContentTypeIdColumnLinks: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  postSitesSiteIdContentTypesContentTypeIdColumnLinks: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'contentType-id': v.string(),
        body: MicrosoftGraphColumnLinkSchema,
      }),
    )
    .output(MicrosoftGraphColumnLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdContentTypesContentTypeIdColumnLinksCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'contentType-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  deleteSitesSiteIdContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'contentType-id': v.string(),
        'columnLink-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'contentType-id': v.string(),
        'columnLink-id': v.string(),
        body: MicrosoftGraphColumnLinkSchema,
      }),
    )
    .output(MicrosoftGraphColumnLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdContentTypesContentTypeIdColumnPositions: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  getSitesSiteIdContentTypesContentTypeIdColumnPositionsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'contentType-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdContentTypesContentTypeIdColumnPositionsColumnDefinitionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  getSitesSiteIdContentTypesContentTypeIdColumns: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  postSitesSiteIdContentTypesContentTypeIdColumns: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'contentType-id': v.string(),
        body: MicrosoftGraphColumnDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdContentTypesContentTypeIdColumnsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'contentType-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  deleteSitesSiteIdContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'contentType-id': v.string(),
        'columnDefinition-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'contentType-id': v.string(),
        'columnDefinition-id': v.string(),
        body: MicrosoftGraphColumnDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdContentTypesContentTypeIdColumnsColumnDefinitionIdSourceColumn: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  postSitesSiteIdContentTypesContentTypeIdMicrosoftGraphAssociateWithHubSites: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'contentType-id': v.string(),
        hubSiteUrls: v.optional(v.array(v.string())),
        propagateToExistingLists: v.optional(v.nullable(v.boolean()), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdContentTypesContentTypeIdMicrosoftGraphCopyToDefaultContentLocation: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'contentType-id': v.string(),
        destinationFileName: v.optional(v.nullable(v.string())),
        sourceFile: v.optional(MicrosoftGraphItemReferenceSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdContentTypesContentTypeIdMicrosoftGraphIsPublished: t.procedure
    .input(v.object({ 'site-id': v.string(), 'contentType-id': v.string() }))
    .output(v.object({ value: v.optional(v.boolean(), false) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdContentTypesContentTypeIdMicrosoftGraphPublish: t.procedure
    .input(v.object({ 'site-id': v.string(), 'contentType-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdContentTypesContentTypeIdMicrosoftGraphUnpublish: t.procedure
    .input(v.object({ 'site-id': v.string(), 'contentType-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDrive: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  getSitesSiteIdDrives: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
    .output(MicrosoftGraphDriveCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDrivesCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDrivesDriveId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  getSitesSiteIdExternalColumns: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  getSitesSiteIdExternalColumnsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdExternalColumnsColumnDefinitionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  getSitesSiteIdItems: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
                'createdByUser',
                'lastModifiedByUser',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'createdByUser', 'lastModifiedByUser'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphBaseItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdItemsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdItemsBaseItemId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'baseItem-id': v.string(),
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
                'createdByUser',
                'lastModifiedByUser',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'createdByUser', 'lastModifiedByUser'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphBaseItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdLists: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
                'displayName',
                'displayName desc',
                'list',
                'list desc',
                'sharepointIds',
                'sharepointIds desc',
                'system',
                'system desc',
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
    .output(MicrosoftGraphListCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdLists: t.procedure
    .input(v.object({ 'site-id': v.string(), body: MicrosoftGraphListSchema }))
    .output(MicrosoftGraphListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  deleteSitesSiteIdListsListId: t.procedure
    .input(v.object({ 'site-id': v.string(), 'list-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdListsListId: t.procedure
    .input(
      v.object({ 'site-id': v.string(), 'list-id': v.string(), body: MicrosoftGraphListSchema }),
    )
    .output(MicrosoftGraphListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdColumns: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  postSitesSiteIdListsListIdColumns: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        body: MicrosoftGraphColumnDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdColumnsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdColumnsColumnDefinitionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  deleteSitesSiteIdListsListIdColumnsColumnDefinitionId: t.procedure
    .input(
      v.object({ 'site-id': v.string(), 'list-id': v.string(), 'columnDefinition-id': v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdListsListIdColumnsColumnDefinitionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        'columnDefinition-id': v.string(),
        body: MicrosoftGraphColumnDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdColumnsColumnDefinitionIdSourceColumn: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  getSitesSiteIdListsListIdContentTypes: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  postSitesSiteIdListsListIdContentTypes: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        body: MicrosoftGraphContentTypeSchema,
      }),
    )
    .output(MicrosoftGraphContentTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdContentTypesCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdListsListIdContentTypesMicrosoftGraphAddCopy: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        contentType: v.optional(v.string()),
      }),
    )
    .output(v.union([MicrosoftGraphContentTypeSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdListsListIdContentTypesMicrosoftGraphAddCopyFromContentTypeHub: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        contentTypeId: v.optional(v.string()),
      }),
    )
    .output(v.union([MicrosoftGraphContentTypeSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdContentTypesMicrosoftGraphGetCompatibleHubContentTypes: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  getSitesSiteIdListsListIdContentTypesContentTypeId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  deleteSitesSiteIdListsListIdContentTypesContentTypeId: t.procedure
    .input(v.object({ 'site-id': v.string(), 'list-id': v.string(), 'contentType-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdListsListIdContentTypesContentTypeId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        'contentType-id': v.string(),
        body: MicrosoftGraphContentTypeSchema,
      }),
    )
    .output(MicrosoftGraphContentTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdContentTypesContentTypeIdBase: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  getSitesSiteIdListsListIdContentTypesContentTypeIdBaseTypes: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  getSitesSiteIdListsListIdContentTypesContentTypeIdBaseTypesCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        'contentType-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdContentTypesContentTypeIdBaseTypesContentTypeId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  getSitesSiteIdListsListIdContentTypesContentTypeIdColumnLinks: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  postSitesSiteIdListsListIdContentTypesContentTypeIdColumnLinks: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        'contentType-id': v.string(),
        body: MicrosoftGraphColumnLinkSchema,
      }),
    )
    .output(MicrosoftGraphColumnLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdContentTypesContentTypeIdColumnLinksCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        'contentType-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  deleteSitesSiteIdListsListIdContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        'contentType-id': v.string(),
        'columnLink-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdListsListIdContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        'contentType-id': v.string(),
        'columnLink-id': v.string(),
        body: MicrosoftGraphColumnLinkSchema,
      }),
    )
    .output(MicrosoftGraphColumnLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdContentTypesContentTypeIdColumnPositions: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  getSitesSiteIdListsListIdContentTypesContentTypeIdColumnPositionsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        'contentType-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdContentTypesContentTypeIdColumnPositionsColumnDefinitionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  getSitesSiteIdListsListIdContentTypesContentTypeIdColumns: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  postSitesSiteIdListsListIdContentTypesContentTypeIdColumns: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        'contentType-id': v.string(),
        body: MicrosoftGraphColumnDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdContentTypesContentTypeIdColumnsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        'contentType-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  deleteSitesSiteIdListsListIdContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        'contentType-id': v.string(),
        'columnDefinition-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdListsListIdContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        'contentType-id': v.string(),
        'columnDefinition-id': v.string(),
        body: MicrosoftGraphColumnDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdContentTypesContentTypeIdColumnsColumnDefinitionIdSourceColumn:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'list-id': v.string(),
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
  postSitesSiteIdListsListIdContentTypesContentTypeIdMicrosoftGraphAssociateWithHubSites:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'list-id': v.string(),
          'contentType-id': v.string(),
          hubSiteUrls: v.optional(v.array(v.string())),
          propagateToExistingLists: v.optional(v.nullable(v.boolean()), false),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSitesSiteIdListsListIdContentTypesContentTypeIdMicrosoftGraphCopyToDefaultContentLocation:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'list-id': v.string(),
          'contentType-id': v.string(),
          destinationFileName: v.optional(v.nullable(v.string())),
          sourceFile: v.optional(MicrosoftGraphItemReferenceSchema),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdListsListIdContentTypesContentTypeIdMicrosoftGraphIsPublished: t.procedure
    .input(v.object({ 'site-id': v.string(), 'list-id': v.string(), 'contentType-id': v.string() }))
    .output(v.object({ value: v.optional(v.boolean(), false) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdListsListIdContentTypesContentTypeIdMicrosoftGraphPublish: t.procedure
    .input(v.object({ 'site-id': v.string(), 'list-id': v.string(), 'contentType-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdListsListIdContentTypesContentTypeIdMicrosoftGraphUnpublish: t.procedure
    .input(v.object({ 'site-id': v.string(), 'list-id': v.string(), 'contentType-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdDrive: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  getSitesSiteIdListsListIdItems: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  postSitesSiteIdListsListIdItems: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        body: MicrosoftGraphListItemSchema,
      }),
    )
    .output(MicrosoftGraphListItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdItemsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdItemsListItemId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  deleteSitesSiteIdListsListIdItemsListItemId: t.procedure
    .input(v.object({ 'site-id': v.string(), 'list-id': v.string(), 'listItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdListsListIdItemsListItemId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        'listItem-id': v.string(),
        body: MicrosoftGraphListItemSchema,
      }),
    )
    .output(MicrosoftGraphListItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdItemsListItemIdAnalytics: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  getSitesSiteIdListsListIdItemsListItemIdDocumentSetVersions: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  postSitesSiteIdListsListIdItemsListItemIdDocumentSetVersions: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        'listItem-id': v.string(),
        body: MicrosoftGraphDocumentSetVersionSchema,
      }),
    )
    .output(MicrosoftGraphDocumentSetVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdItemsListItemIdDocumentSetVersionsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        'listItem-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdItemsListItemIdDocumentSetVersionsDocumentSetVersionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  deleteSitesSiteIdListsListIdItemsListItemIdDocumentSetVersionsDocumentSetVersionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        'listItem-id': v.string(),
        'documentSetVersion-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdListsListIdItemsListItemIdDocumentSetVersionsDocumentSetVersionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        'listItem-id': v.string(),
        'documentSetVersion-id': v.string(),
        body: MicrosoftGraphDocumentSetVersionSchema,
      }),
    )
    .output(MicrosoftGraphDocumentSetVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdListsListIdItemsListItemIdDocumentSetVersionsDocumentSetVersionIdMicrosoftGraphRestore:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'list-id': v.string(),
          'listItem-id': v.string(),
          'documentSetVersion-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdListsListIdItemsListItemIdDriveItem: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  getSitesSiteIdListsListIdItemsListItemIdDriveItemContent: t.procedure
    .input(v.object({ 'site-id': v.string(), 'list-id': v.string(), 'listItem-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdListsListIdItemsListItemIdDriveItemContent: t.procedure
    .input(v.object({ 'site-id': v.string(), 'list-id': v.string(), 'listItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdItemsListItemIdFields: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  deleteSitesSiteIdListsListIdItemsListItemIdFields: t.procedure
    .input(v.object({ 'site-id': v.string(), 'list-id': v.string(), 'listItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdListsListIdItemsListItemIdFields: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        'listItem-id': v.string(),
        body: MicrosoftGraphFieldValueSetSchema,
      }),
    )
    .output(MicrosoftGraphFieldValueSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdItemsListItemIdMicrosoftGraphGetActivitiesByInterval: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  getSitesSiteIdListsListIdItemsListItemIdMicrosoftGraphGetActivitiesByIntervalStartDateTimeStartDateTimeEndDateTimeEndDateTimeIntervalInterval:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'list-id': v.string(),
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
  getSitesSiteIdListsListIdItemsListItemIdVersions: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  postSitesSiteIdListsListIdItemsListItemIdVersions: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        'listItem-id': v.string(),
        body: MicrosoftGraphListItemVersionSchema,
      }),
    )
    .output(MicrosoftGraphListItemVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdItemsListItemIdVersionsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        'listItem-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdItemsListItemIdVersionsListItemVersionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  deleteSitesSiteIdListsListIdItemsListItemIdVersionsListItemVersionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        'listItem-id': v.string(),
        'listItemVersion-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdListsListIdItemsListItemIdVersionsListItemVersionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        'listItem-id': v.string(),
        'listItemVersion-id': v.string(),
        body: MicrosoftGraphListItemVersionSchema,
      }),
    )
    .output(MicrosoftGraphListItemVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdItemsListItemIdVersionsListItemVersionIdFields: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  deleteSitesSiteIdListsListIdItemsListItemIdVersionsListItemVersionIdFields: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        'listItem-id': v.string(),
        'listItemVersion-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdListsListIdItemsListItemIdVersionsListItemVersionIdFields: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        'listItem-id': v.string(),
        'listItemVersion-id': v.string(),
        body: MicrosoftGraphFieldValueSetSchema,
      }),
    )
    .output(MicrosoftGraphFieldValueSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdListsListIdItemsListItemIdVersionsListItemVersionIdMicrosoftGraphRestoreVersion:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'list-id': v.string(),
          'listItem-id': v.string(),
          'listItemVersion-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdListsListIdOperations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  postSitesSiteIdListsListIdOperations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        body: MicrosoftGraphRichLongRunningOperationSchema,
      }),
    )
    .output(MicrosoftGraphRichLongRunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdOperationsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdOperationsRichLongRunningOperationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  deleteSitesSiteIdListsListIdOperationsRichLongRunningOperationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        'richLongRunningOperation-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdListsListIdOperationsRichLongRunningOperationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        'richLongRunningOperation-id': v.string(),
        body: MicrosoftGraphRichLongRunningOperationSchema,
      }),
    )
    .output(MicrosoftGraphRichLongRunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdSubscriptions: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  postSitesSiteIdListsListIdSubscriptions: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        body: MicrosoftGraphSubscriptionSchema,
      }),
    )
    .output(MicrosoftGraphSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdSubscriptionsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdListsListIdSubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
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
  deleteSitesSiteIdListsListIdSubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({ 'site-id': v.string(), 'list-id': v.string(), 'subscription-id': v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdListsListIdSubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'list-id': v.string(),
        'subscription-id': v.string(),
        body: MicrosoftGraphSubscriptionSchema,
      }),
    )
    .output(MicrosoftGraphSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdListsListIdSubscriptionsSubscriptionIdMicrosoftGraphReauthorize: t.procedure
    .input(
      v.object({ 'site-id': v.string(), 'list-id': v.string(), 'subscription-id': v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdMicrosoftGraphGetActivitiesByInterval: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  getSitesSiteIdMicrosoftGraphGetActivitiesByIntervalStartDateTimeStartDateTimeEndDateTimeEndDateTimeIntervalInterval:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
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
  getSitesSiteIdMicrosoftGraphGetApplicableContentTypesForListListIdListId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        listId: v.string(),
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
  getSitesSiteIdMicrosoftGraphGetByPathPathPath: t.procedure
    .input(v.object({ 'site-id': v.string(), path: v.nullable(v.string()) }))
    .output(v.union([MicrosoftGraphSiteSchema, v.nullable(v.object({}))]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenote: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'notebooks',
                'operations',
                'pages',
                'resources',
                'sectionGroups',
                'sections',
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
                'notebooks',
                'operations',
                'pages',
                'resources',
                'sectionGroups',
                'sections',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphOnenoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdOnenote: t.procedure.input(v.object({ 'site-id': v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSitesSiteIdOnenote: t.procedure
    .input(v.object({ 'site-id': v.string(), body: MicrosoftGraphOnenoteSchema }))
    .output(MicrosoftGraphOnenoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteNotebooks: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
                'self',
                'self desc',
                'createdDateTime',
                'createdDateTime desc',
                'createdBy',
                'createdBy desc',
                'displayName',
                'displayName desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'isDefault',
                'isDefault desc',
                'isShared',
                'isShared desc',
                'links',
                'links desc',
                'sectionGroupsUrl',
                'sectionGroupsUrl desc',
                'sectionsUrl',
                'sectionsUrl desc',
                'userRole',
                'userRole desc',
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
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'isDefault',
                'isShared',
                'links',
                'sectionGroupsUrl',
                'sectionsUrl',
                'userRole',
                'sectionGroups',
                'sections',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'sectionGroups', 'sections'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphNotebookCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdOnenoteNotebooks: t.procedure
    .input(v.object({ 'site-id': v.string(), body: MicrosoftGraphNotebookSchema }))
    .output(MicrosoftGraphNotebookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteNotebooksCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdOnenoteNotebooksMicrosoftGraphGetNotebookFromWebUrl: t.procedure
    .input(v.object({ 'site-id': v.string(), webUrl: v.optional(v.nullable(v.string())) }))
    .output(v.union([MicrosoftGraphCopyNotebookModelSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteNotebooksMicrosoftGraphGetRecentNotebooksIncludePersonalNotebooksIncludePersonalNotebooks:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          includePersonalNotebooks: v.optional(v.boolean(), false),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([MicrosoftGraphRecentNotebookSchema, v.nullable(v.object({}))]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdOnenoteNotebooksNotebookId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'isDefault',
                'isShared',
                'links',
                'sectionGroupsUrl',
                'sectionsUrl',
                'userRole',
                'sectionGroups',
                'sections',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'sectionGroups', 'sections'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphNotebookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdOnenoteNotebooksNotebookId: t.procedure
    .input(v.object({ 'site-id': v.string(), 'notebook-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdOnenoteNotebooksNotebookId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
        body: MicrosoftGraphNotebookSchema,
      }),
    )
    .output(MicrosoftGraphNotebookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdOnenoteNotebooksNotebookIdMicrosoftGraphCopyNotebook: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
        groupId: v.optional(v.nullable(v.string())),
        notebookFolder: v.optional(v.nullable(v.string())),
        renameAs: v.optional(v.nullable(v.string())),
        siteCollectionId: v.optional(v.nullable(v.string())),
        siteId: v.optional(v.nullable(v.string())),
      }),
    )
    .output(v.union([MicrosoftGraphOnenoteOperationSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionGroups: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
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
                'self',
                'self desc',
                'createdDateTime',
                'createdDateTime desc',
                'createdBy',
                'createdBy desc',
                'displayName',
                'displayName desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'sectionGroupsUrl',
                'sectionGroupsUrl desc',
                'sectionsUrl',
                'sectionsUrl desc',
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
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'sectionGroupsUrl',
                'sectionsUrl',
                'parentNotebook',
                'parentSectionGroup',
                'sectionGroups',
                'sections',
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
                'parentNotebook',
                'parentSectionGroup',
                'sectionGroups',
                'sections',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSectionGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdOnenoteNotebooksNotebookIdSectionGroups: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
        body: MicrosoftGraphSectionGroupSchema,
      }),
    )
    .output(MicrosoftGraphSectionGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
        'sectionGroup-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'sectionGroupsUrl',
                'sectionsUrl',
                'parentNotebook',
                'parentSectionGroup',
                'sectionGroups',
                'sections',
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
                'parentNotebook',
                'parentSectionGroup',
                'sectionGroups',
                'sections',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSectionGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupId: t.procedure
    .input(
      v.object({ 'site-id': v.string(), 'notebook-id': v.string(), 'sectionGroup-id': v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
        'sectionGroup-id': v.string(),
        body: MicrosoftGraphSectionGroupSchema,
      }),
    )
    .output(MicrosoftGraphSectionGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdParentNotebook: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
        'sectionGroup-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'isDefault',
                'isShared',
                'links',
                'sectionGroupsUrl',
                'sectionsUrl',
                'userRole',
                'sectionGroups',
                'sections',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'sectionGroups', 'sections'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphNotebookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdParentSectionGroup: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
        'sectionGroup-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'sectionGroupsUrl',
                'sectionsUrl',
                'parentNotebook',
                'parentSectionGroup',
                'sectionGroups',
                'sections',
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
                'parentNotebook',
                'parentSectionGroup',
                'sectionGroups',
                'sections',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSectionGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionGroups: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
        'sectionGroup-id': v.string(),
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
                'self',
                'self desc',
                'createdDateTime',
                'createdDateTime desc',
                'createdBy',
                'createdBy desc',
                'displayName',
                'displayName desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'sectionGroupsUrl',
                'sectionGroupsUrl desc',
                'sectionsUrl',
                'sectionsUrl desc',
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
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'sectionGroupsUrl',
                'sectionsUrl',
                'parentNotebook',
                'parentSectionGroup',
                'sectionGroups',
                'sections',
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
                'parentNotebook',
                'parentSectionGroup',
                'sectionGroups',
                'sections',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSectionGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionGroupsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
        'sectionGroup-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionGroupsSectionGroupId1:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'sectionGroup-id': v.string(),
          'sectionGroup-id1': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'self',
                  'createdDateTime',
                  'createdBy',
                  'displayName',
                  'lastModifiedBy',
                  'lastModifiedDateTime',
                  'sectionGroupsUrl',
                  'sectionsUrl',
                  'parentNotebook',
                  'parentSectionGroup',
                  'sectionGroups',
                  'sections',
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
                  'parentNotebook',
                  'parentSectionGroup',
                  'sectionGroups',
                  'sections',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphSectionGroupSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSections: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
        'sectionGroup-id': v.string(),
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
                'self',
                'self desc',
                'createdDateTime',
                'createdDateTime desc',
                'createdBy',
                'createdBy desc',
                'displayName',
                'displayName desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'isDefault',
                'isDefault desc',
                'links',
                'links desc',
                'pagesUrl',
                'pagesUrl desc',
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
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'isDefault',
                'links',
                'pagesUrl',
                'pages',
                'parentNotebook',
                'parentSectionGroup',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'pages', 'parentNotebook', 'parentSectionGroup'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphOnenoteSectionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSections: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
        'sectionGroup-id': v.string(),
        body: MicrosoftGraphOnenoteSectionSchema,
      }),
    )
    .output(MicrosoftGraphOnenoteSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
        'sectionGroup-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'self',
                  'createdDateTime',
                  'createdBy',
                  'displayName',
                  'lastModifiedBy',
                  'lastModifiedDateTime',
                  'isDefault',
                  'links',
                  'pagesUrl',
                  'pages',
                  'parentNotebook',
                  'parentSectionGroup',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'pages', 'parentNotebook', 'parentSectionGroup'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphOnenoteSectionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          body: MicrosoftGraphOnenoteSectionSchema,
        }),
      )
      .output(MicrosoftGraphOnenoteSectionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdMicrosoftGraphCopyToNotebook:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          groupId: v.optional(v.nullable(v.string())),
          id: v.optional(v.nullable(v.string())),
          renameAs: v.optional(v.nullable(v.string())),
          siteCollectionId: v.optional(v.nullable(v.string())),
          siteId: v.optional(v.nullable(v.string())),
        }),
      )
      .output(v.union([MicrosoftGraphOnenoteOperationSchema, v.nullable(v.object({}))]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdMicrosoftGraphCopyToSectionGroup:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          groupId: v.optional(v.nullable(v.string())),
          id: v.optional(v.nullable(v.string())),
          renameAs: v.optional(v.nullable(v.string())),
          siteCollectionId: v.optional(v.nullable(v.string())),
          siteId: v.optional(v.nullable(v.string())),
        }),
      )
      .output(v.union([MicrosoftGraphOnenoteOperationSchema, v.nullable(v.object({}))]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPages:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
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
                  'self',
                  'self desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'content',
                  'content desc',
                  'contentUrl',
                  'contentUrl desc',
                  'createdByAppId',
                  'createdByAppId desc',
                  'lastModifiedDateTime',
                  'lastModifiedDateTime desc',
                  'level',
                  'level desc',
                  'links',
                  'links desc',
                  'order',
                  'order desc',
                  'title',
                  'title desc',
                  'userTags',
                  'userTags desc',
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
                  'self',
                  'createdDateTime',
                  'content',
                  'contentUrl',
                  'createdByAppId',
                  'lastModifiedDateTime',
                  'level',
                  'links',
                  'order',
                  'title',
                  'userTags',
                  'parentNotebook',
                  'parentSection',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'parentNotebook', 'parentSection'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphOnenotePageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPages:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          body: MicrosoftGraphOnenotePageSchema,
        }),
      )
      .output(MicrosoftGraphOnenotePageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesCount:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'self',
                  'createdDateTime',
                  'content',
                  'contentUrl',
                  'createdByAppId',
                  'lastModifiedDateTime',
                  'level',
                  'links',
                  'order',
                  'title',
                  'userTags',
                  'parentNotebook',
                  'parentSection',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'parentNotebook', 'parentSection'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphOnenotePageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
          body: MicrosoftGraphOnenotePageSchema,
        }),
      )
      .output(MicrosoftGraphOnenotePageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdContent:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdContent:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphCopyToSection:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
          groupId: v.optional(v.nullable(v.string())),
          id: v.optional(v.nullable(v.string())),
          siteCollectionId: v.optional(v.nullable(v.string())),
          siteId: v.optional(v.nullable(v.string())),
        }),
      )
      .output(v.union([MicrosoftGraphOnenoteOperationSchema, v.nullable(v.object({}))]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphOnenotePatchContent:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
          commands: v.optional(
            v.array(
              v.union([MicrosoftGraphOnenotePatchContentCommandSchema, v.nullable(v.object({}))]),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphPreview:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
        }),
      )
      .output(v.union([MicrosoftGraphOnenotePagePreviewSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdParentNotebook:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'self',
                  'createdDateTime',
                  'createdBy',
                  'displayName',
                  'lastModifiedBy',
                  'lastModifiedDateTime',
                  'isDefault',
                  'isShared',
                  'links',
                  'sectionGroupsUrl',
                  'sectionsUrl',
                  'userRole',
                  'sectionGroups',
                  'sections',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'sectionGroups', 'sections'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphNotebookSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdParentSection:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'self',
                  'createdDateTime',
                  'createdBy',
                  'displayName',
                  'lastModifiedBy',
                  'lastModifiedDateTime',
                  'isDefault',
                  'links',
                  'pagesUrl',
                  'pages',
                  'parentNotebook',
                  'parentSectionGroup',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'pages', 'parentNotebook', 'parentSectionGroup'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphOnenoteSectionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdParentNotebook:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'self',
                  'createdDateTime',
                  'createdBy',
                  'displayName',
                  'lastModifiedBy',
                  'lastModifiedDateTime',
                  'isDefault',
                  'isShared',
                  'links',
                  'sectionGroupsUrl',
                  'sectionsUrl',
                  'userRole',
                  'sectionGroups',
                  'sections',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'sectionGroups', 'sections'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphNotebookSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdParentSectionGroup:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'self',
                  'createdDateTime',
                  'createdBy',
                  'displayName',
                  'lastModifiedBy',
                  'lastModifiedDateTime',
                  'sectionGroupsUrl',
                  'sectionsUrl',
                  'parentNotebook',
                  'parentSectionGroup',
                  'sectionGroups',
                  'sections',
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
                  'parentNotebook',
                  'parentSectionGroup',
                  'sectionGroups',
                  'sections',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphSectionGroupSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSections: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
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
                'self',
                'self desc',
                'createdDateTime',
                'createdDateTime desc',
                'createdBy',
                'createdBy desc',
                'displayName',
                'displayName desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'isDefault',
                'isDefault desc',
                'links',
                'links desc',
                'pagesUrl',
                'pagesUrl desc',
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
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'isDefault',
                'links',
                'pagesUrl',
                'pages',
                'parentNotebook',
                'parentSectionGroup',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'pages', 'parentNotebook', 'parentSectionGroup'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphOnenoteSectionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdOnenoteNotebooksNotebookIdSections: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
        body: MicrosoftGraphOnenoteSectionSchema,
      }),
    )
    .output(MicrosoftGraphOnenoteSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionsOnenoteSectionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
        'onenoteSection-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'isDefault',
                'links',
                'pagesUrl',
                'pages',
                'parentNotebook',
                'parentSectionGroup',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'pages', 'parentNotebook', 'parentSectionGroup'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphOnenoteSectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdOnenoteNotebooksNotebookIdSectionsOnenoteSectionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
        'onenoteSection-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdOnenoteNotebooksNotebookIdSectionsOnenoteSectionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
        'onenoteSection-id': v.string(),
        body: MicrosoftGraphOnenoteSectionSchema,
      }),
    )
    .output(MicrosoftGraphOnenoteSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdMicrosoftGraphCopyToNotebook:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'onenoteSection-id': v.string(),
          groupId: v.optional(v.nullable(v.string())),
          id: v.optional(v.nullable(v.string())),
          renameAs: v.optional(v.nullable(v.string())),
          siteCollectionId: v.optional(v.nullable(v.string())),
          siteId: v.optional(v.nullable(v.string())),
        }),
      )
      .output(v.union([MicrosoftGraphOnenoteOperationSchema, v.nullable(v.object({}))]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSitesSiteIdOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdMicrosoftGraphCopyToSectionGroup:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'onenoteSection-id': v.string(),
          groupId: v.optional(v.nullable(v.string())),
          id: v.optional(v.nullable(v.string())),
          renameAs: v.optional(v.nullable(v.string())),
          siteCollectionId: v.optional(v.nullable(v.string())),
          siteId: v.optional(v.nullable(v.string())),
        }),
      )
      .output(v.union([MicrosoftGraphOnenoteOperationSchema, v.nullable(v.object({}))]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPages: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
        'onenoteSection-id': v.string(),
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
                'self',
                'self desc',
                'createdDateTime',
                'createdDateTime desc',
                'content',
                'content desc',
                'contentUrl',
                'contentUrl desc',
                'createdByAppId',
                'createdByAppId desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'level',
                'level desc',
                'links',
                'links desc',
                'order',
                'order desc',
                'title',
                'title desc',
                'userTags',
                'userTags desc',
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
                'self',
                'createdDateTime',
                'content',
                'contentUrl',
                'createdByAppId',
                'lastModifiedDateTime',
                'level',
                'links',
                'order',
                'title',
                'userTags',
                'parentNotebook',
                'parentSection',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'parentNotebook', 'parentSection'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphOnenotePageCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPages: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
        'onenoteSection-id': v.string(),
        body: MicrosoftGraphOnenotePageSchema,
      }),
    )
    .output(MicrosoftGraphOnenotePageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
        'onenoteSection-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
        'onenoteSection-id': v.string(),
        'onenotePage-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'self',
                'createdDateTime',
                'content',
                'contentUrl',
                'createdByAppId',
                'lastModifiedDateTime',
                'level',
                'links',
                'order',
                'title',
                'userTags',
                'parentNotebook',
                'parentSection',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'parentNotebook', 'parentSection'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphOnenotePageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
        'onenoteSection-id': v.string(),
        'onenotePage-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
        'onenoteSection-id': v.string(),
        'onenotePage-id': v.string(),
        body: MicrosoftGraphOnenotePageSchema,
      }),
    )
    .output(MicrosoftGraphOnenotePageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageIdContent:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putSitesSiteIdOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageIdContent:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSitesSiteIdOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphCopyToSection:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
          groupId: v.optional(v.nullable(v.string())),
          id: v.optional(v.nullable(v.string())),
          siteCollectionId: v.optional(v.nullable(v.string())),
          siteId: v.optional(v.nullable(v.string())),
        }),
      )
      .output(v.union([MicrosoftGraphOnenoteOperationSchema, v.nullable(v.object({}))]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSitesSiteIdOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphOnenotePatchContent:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
          commands: v.optional(
            v.array(
              v.union([MicrosoftGraphOnenotePatchContentCommandSchema, v.nullable(v.object({}))]),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphPreview:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
        }),
      )
      .output(v.union([MicrosoftGraphOnenotePagePreviewSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageIdParentNotebook:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'self',
                  'createdDateTime',
                  'createdBy',
                  'displayName',
                  'lastModifiedBy',
                  'lastModifiedDateTime',
                  'isDefault',
                  'isShared',
                  'links',
                  'sectionGroupsUrl',
                  'sectionsUrl',
                  'userRole',
                  'sectionGroups',
                  'sections',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'sectionGroups', 'sections'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphNotebookSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageIdParentSection:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'notebook-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'self',
                  'createdDateTime',
                  'createdBy',
                  'displayName',
                  'lastModifiedBy',
                  'lastModifiedDateTime',
                  'isDefault',
                  'links',
                  'pagesUrl',
                  'pages',
                  'parentNotebook',
                  'parentSectionGroup',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'pages', 'parentNotebook', 'parentSectionGroup'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphOnenoteSectionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdParentNotebook: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
        'onenoteSection-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'isDefault',
                'isShared',
                'links',
                'sectionGroupsUrl',
                'sectionsUrl',
                'userRole',
                'sectionGroups',
                'sections',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'sectionGroups', 'sections'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphNotebookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdParentSectionGroup: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'notebook-id': v.string(),
        'onenoteSection-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'sectionGroupsUrl',
                'sectionsUrl',
                'parentNotebook',
                'parentSectionGroup',
                'sectionGroups',
                'sections',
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
                'parentNotebook',
                'parentSectionGroup',
                'sectionGroups',
                'sections',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSectionGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteOperations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
                'status',
                'status desc',
                'error',
                'error desc',
                'percentComplete',
                'percentComplete desc',
                'resourceId',
                'resourceId desc',
                'resourceLocation',
                'resourceLocation desc',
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
                'status',
                'error',
                'percentComplete',
                'resourceId',
                'resourceLocation',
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
    .output(MicrosoftGraphOnenoteOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdOnenoteOperations: t.procedure
    .input(v.object({ 'site-id': v.string(), body: MicrosoftGraphOnenoteOperationSchema }))
    .output(MicrosoftGraphOnenoteOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteOperationsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteOperationsOnenoteOperationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'onenoteOperation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'lastActionDateTime',
                'status',
                'error',
                'percentComplete',
                'resourceId',
                'resourceLocation',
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
    .output(MicrosoftGraphOnenoteOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdOnenoteOperationsOnenoteOperationId: t.procedure
    .input(v.object({ 'site-id': v.string(), 'onenoteOperation-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdOnenoteOperationsOnenoteOperationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'onenoteOperation-id': v.string(),
        body: MicrosoftGraphOnenoteOperationSchema,
      }),
    )
    .output(MicrosoftGraphOnenoteOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenotePages: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
                'self',
                'self desc',
                'createdDateTime',
                'createdDateTime desc',
                'content',
                'content desc',
                'contentUrl',
                'contentUrl desc',
                'createdByAppId',
                'createdByAppId desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'level',
                'level desc',
                'links',
                'links desc',
                'order',
                'order desc',
                'title',
                'title desc',
                'userTags',
                'userTags desc',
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
                'self',
                'createdDateTime',
                'content',
                'contentUrl',
                'createdByAppId',
                'lastModifiedDateTime',
                'level',
                'links',
                'order',
                'title',
                'userTags',
                'parentNotebook',
                'parentSection',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'parentNotebook', 'parentSection'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphOnenotePageCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdOnenotePages: t.procedure
    .input(v.object({ 'site-id': v.string(), body: MicrosoftGraphOnenotePageSchema }))
    .output(MicrosoftGraphOnenotePageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenotePagesCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenotePagesOnenotePageId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'onenotePage-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'self',
                'createdDateTime',
                'content',
                'contentUrl',
                'createdByAppId',
                'lastModifiedDateTime',
                'level',
                'links',
                'order',
                'title',
                'userTags',
                'parentNotebook',
                'parentSection',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'parentNotebook', 'parentSection'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphOnenotePageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdOnenotePagesOnenotePageId: t.procedure
    .input(v.object({ 'site-id': v.string(), 'onenotePage-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdOnenotePagesOnenotePageId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'onenotePage-id': v.string(),
        body: MicrosoftGraphOnenotePageSchema,
      }),
    )
    .output(MicrosoftGraphOnenotePageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenotePagesOnenotePageIdContent: t.procedure
    .input(v.object({ 'site-id': v.string(), 'onenotePage-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdOnenotePagesOnenotePageIdContent: t.procedure
    .input(v.object({ 'site-id': v.string(), 'onenotePage-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdOnenotePagesOnenotePageIdMicrosoftGraphCopyToSection: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'onenotePage-id': v.string(),
        groupId: v.optional(v.nullable(v.string())),
        id: v.optional(v.nullable(v.string())),
        siteCollectionId: v.optional(v.nullable(v.string())),
        siteId: v.optional(v.nullable(v.string())),
      }),
    )
    .output(v.union([MicrosoftGraphOnenoteOperationSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdOnenotePagesOnenotePageIdMicrosoftGraphOnenotePatchContent: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'onenotePage-id': v.string(),
        commands: v.optional(
          v.array(
            v.union([MicrosoftGraphOnenotePatchContentCommandSchema, v.nullable(v.object({}))]),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenotePagesOnenotePageIdMicrosoftGraphPreview: t.procedure
    .input(v.object({ 'site-id': v.string(), 'onenotePage-id': v.string() }))
    .output(v.union([MicrosoftGraphOnenotePagePreviewSchema, v.nullable(v.object({}))]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenotePagesOnenotePageIdParentNotebook: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'onenotePage-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'isDefault',
                'isShared',
                'links',
                'sectionGroupsUrl',
                'sectionsUrl',
                'userRole',
                'sectionGroups',
                'sections',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'sectionGroups', 'sections'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphNotebookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenotePagesOnenotePageIdParentSection: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'onenotePage-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'isDefault',
                'links',
                'pagesUrl',
                'pages',
                'parentNotebook',
                'parentSectionGroup',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'pages', 'parentNotebook', 'parentSectionGroup'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphOnenoteSectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteResources: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
                'self',
                'self desc',
                'content',
                'content desc',
                'contentUrl',
                'contentUrl desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'self', 'content', 'contentUrl'])),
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
    .output(MicrosoftGraphOnenoteResourceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdOnenoteResources: t.procedure
    .input(v.object({ 'site-id': v.string(), body: MicrosoftGraphOnenoteResourceSchema }))
    .output(MicrosoftGraphOnenoteResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteResourcesCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteResourcesOnenoteResourceId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'onenoteResource-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'self', 'content', 'contentUrl'])),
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
    .output(MicrosoftGraphOnenoteResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdOnenoteResourcesOnenoteResourceId: t.procedure
    .input(v.object({ 'site-id': v.string(), 'onenoteResource-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdOnenoteResourcesOnenoteResourceId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'onenoteResource-id': v.string(),
        body: MicrosoftGraphOnenoteResourceSchema,
      }),
    )
    .output(MicrosoftGraphOnenoteResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteResourcesOnenoteResourceIdContent: t.procedure
    .input(v.object({ 'site-id': v.string(), 'onenoteResource-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdOnenoteResourcesOnenoteResourceIdContent: t.procedure
    .input(v.object({ 'site-id': v.string(), 'onenoteResource-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteSectionGroups: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
                'self',
                'self desc',
                'createdDateTime',
                'createdDateTime desc',
                'createdBy',
                'createdBy desc',
                'displayName',
                'displayName desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'sectionGroupsUrl',
                'sectionGroupsUrl desc',
                'sectionsUrl',
                'sectionsUrl desc',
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
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'sectionGroupsUrl',
                'sectionsUrl',
                'parentNotebook',
                'parentSectionGroup',
                'sectionGroups',
                'sections',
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
                'parentNotebook',
                'parentSectionGroup',
                'sectionGroups',
                'sections',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSectionGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdOnenoteSectionGroups: t.procedure
    .input(v.object({ 'site-id': v.string(), body: MicrosoftGraphSectionGroupSchema }))
    .output(MicrosoftGraphSectionGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteSectionGroupsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteSectionGroupsSectionGroupId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'sectionGroup-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'sectionGroupsUrl',
                'sectionsUrl',
                'parentNotebook',
                'parentSectionGroup',
                'sectionGroups',
                'sections',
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
                'parentNotebook',
                'parentSectionGroup',
                'sectionGroups',
                'sections',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSectionGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdOnenoteSectionGroupsSectionGroupId: t.procedure
    .input(v.object({ 'site-id': v.string(), 'sectionGroup-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdOnenoteSectionGroupsSectionGroupId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'sectionGroup-id': v.string(),
        body: MicrosoftGraphSectionGroupSchema,
      }),
    )
    .output(MicrosoftGraphSectionGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteSectionGroupsSectionGroupIdParentNotebook: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'sectionGroup-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'isDefault',
                'isShared',
                'links',
                'sectionGroupsUrl',
                'sectionsUrl',
                'userRole',
                'sectionGroups',
                'sections',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'sectionGroups', 'sections'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphNotebookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteSectionGroupsSectionGroupIdParentSectionGroup: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'sectionGroup-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'sectionGroupsUrl',
                'sectionsUrl',
                'parentNotebook',
                'parentSectionGroup',
                'sectionGroups',
                'sections',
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
                'parentNotebook',
                'parentSectionGroup',
                'sectionGroups',
                'sections',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSectionGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteSectionGroupsSectionGroupIdSectionGroups: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'sectionGroup-id': v.string(),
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
                'self',
                'self desc',
                'createdDateTime',
                'createdDateTime desc',
                'createdBy',
                'createdBy desc',
                'displayName',
                'displayName desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'sectionGroupsUrl',
                'sectionGroupsUrl desc',
                'sectionsUrl',
                'sectionsUrl desc',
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
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'sectionGroupsUrl',
                'sectionsUrl',
                'parentNotebook',
                'parentSectionGroup',
                'sectionGroups',
                'sections',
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
                'parentNotebook',
                'parentSectionGroup',
                'sectionGroups',
                'sections',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSectionGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteSectionGroupsSectionGroupIdSectionGroupsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'sectionGroup-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteSectionGroupsSectionGroupIdSectionGroupsSectionGroupId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'sectionGroup-id': v.string(),
        'sectionGroup-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'sectionGroupsUrl',
                'sectionsUrl',
                'parentNotebook',
                'parentSectionGroup',
                'sectionGroups',
                'sections',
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
                'parentNotebook',
                'parentSectionGroup',
                'sectionGroups',
                'sections',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSectionGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteSectionGroupsSectionGroupIdSections: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'sectionGroup-id': v.string(),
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
                'self',
                'self desc',
                'createdDateTime',
                'createdDateTime desc',
                'createdBy',
                'createdBy desc',
                'displayName',
                'displayName desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'isDefault',
                'isDefault desc',
                'links',
                'links desc',
                'pagesUrl',
                'pagesUrl desc',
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
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'isDefault',
                'links',
                'pagesUrl',
                'pages',
                'parentNotebook',
                'parentSectionGroup',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'pages', 'parentNotebook', 'parentSectionGroup'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphOnenoteSectionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdOnenoteSectionGroupsSectionGroupIdSections: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'sectionGroup-id': v.string(),
        body: MicrosoftGraphOnenoteSectionSchema,
      }),
    )
    .output(MicrosoftGraphOnenoteSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteSectionGroupsSectionGroupIdSectionsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'sectionGroup-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'sectionGroup-id': v.string(),
        'onenoteSection-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'isDefault',
                'links',
                'pagesUrl',
                'pages',
                'parentNotebook',
                'parentSectionGroup',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'pages', 'parentNotebook', 'parentSectionGroup'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphOnenoteSectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'sectionGroup-id': v.string(),
        'onenoteSection-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'sectionGroup-id': v.string(),
        'onenoteSection-id': v.string(),
        body: MicrosoftGraphOnenoteSectionSchema,
      }),
    )
    .output(MicrosoftGraphOnenoteSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdMicrosoftGraphCopyToNotebook:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          groupId: v.optional(v.nullable(v.string())),
          id: v.optional(v.nullable(v.string())),
          renameAs: v.optional(v.nullable(v.string())),
          siteCollectionId: v.optional(v.nullable(v.string())),
          siteId: v.optional(v.nullable(v.string())),
        }),
      )
      .output(v.union([MicrosoftGraphOnenoteOperationSchema, v.nullable(v.object({}))]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSitesSiteIdOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdMicrosoftGraphCopyToSectionGroup:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          groupId: v.optional(v.nullable(v.string())),
          id: v.optional(v.nullable(v.string())),
          renameAs: v.optional(v.nullable(v.string())),
          siteCollectionId: v.optional(v.nullable(v.string())),
          siteId: v.optional(v.nullable(v.string())),
        }),
      )
      .output(v.union([MicrosoftGraphOnenoteOperationSchema, v.nullable(v.object({}))]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPages: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'sectionGroup-id': v.string(),
        'onenoteSection-id': v.string(),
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
                'self',
                'self desc',
                'createdDateTime',
                'createdDateTime desc',
                'content',
                'content desc',
                'contentUrl',
                'contentUrl desc',
                'createdByAppId',
                'createdByAppId desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'level',
                'level desc',
                'links',
                'links desc',
                'order',
                'order desc',
                'title',
                'title desc',
                'userTags',
                'userTags desc',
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
                'self',
                'createdDateTime',
                'content',
                'contentUrl',
                'createdByAppId',
                'lastModifiedDateTime',
                'level',
                'links',
                'order',
                'title',
                'userTags',
                'parentNotebook',
                'parentSection',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'parentNotebook', 'parentSection'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphOnenotePageCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPages: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'sectionGroup-id': v.string(),
        'onenoteSection-id': v.string(),
        body: MicrosoftGraphOnenotePageSchema,
      }),
    )
    .output(MicrosoftGraphOnenotePageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'sectionGroup-id': v.string(),
        'onenoteSection-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'self',
                  'createdDateTime',
                  'content',
                  'contentUrl',
                  'createdByAppId',
                  'lastModifiedDateTime',
                  'level',
                  'links',
                  'order',
                  'title',
                  'userTags',
                  'parentNotebook',
                  'parentSection',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'parentNotebook', 'parentSection'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphOnenotePageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSitesSiteIdOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSitesSiteIdOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
          body: MicrosoftGraphOnenotePageSchema,
        }),
      )
      .output(MicrosoftGraphOnenotePageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdContent:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putSitesSiteIdOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdContent:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSitesSiteIdOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphCopyToSection:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
          groupId: v.optional(v.nullable(v.string())),
          id: v.optional(v.nullable(v.string())),
          siteCollectionId: v.optional(v.nullable(v.string())),
          siteId: v.optional(v.nullable(v.string())),
        }),
      )
      .output(v.union([MicrosoftGraphOnenoteOperationSchema, v.nullable(v.object({}))]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSitesSiteIdOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphOnenotePatchContent:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
          commands: v.optional(
            v.array(
              v.union([MicrosoftGraphOnenotePatchContentCommandSchema, v.nullable(v.object({}))]),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphPreview:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
        }),
      )
      .output(v.union([MicrosoftGraphOnenotePagePreviewSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdParentNotebook:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'self',
                  'createdDateTime',
                  'createdBy',
                  'displayName',
                  'lastModifiedBy',
                  'lastModifiedDateTime',
                  'isDefault',
                  'isShared',
                  'links',
                  'sectionGroupsUrl',
                  'sectionsUrl',
                  'userRole',
                  'sectionGroups',
                  'sections',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'sectionGroups', 'sections'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphNotebookSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdParentSection:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'self',
                  'createdDateTime',
                  'createdBy',
                  'displayName',
                  'lastModifiedBy',
                  'lastModifiedDateTime',
                  'isDefault',
                  'links',
                  'pagesUrl',
                  'pages',
                  'parentNotebook',
                  'parentSectionGroup',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'pages', 'parentNotebook', 'parentSectionGroup'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphOnenoteSectionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdParentNotebook:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'self',
                  'createdDateTime',
                  'createdBy',
                  'displayName',
                  'lastModifiedBy',
                  'lastModifiedDateTime',
                  'isDefault',
                  'isShared',
                  'links',
                  'sectionGroupsUrl',
                  'sectionsUrl',
                  'userRole',
                  'sectionGroups',
                  'sections',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'sectionGroups', 'sections'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphNotebookSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdParentSectionGroup:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'sectionGroup-id': v.string(),
          'onenoteSection-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'self',
                  'createdDateTime',
                  'createdBy',
                  'displayName',
                  'lastModifiedBy',
                  'lastModifiedDateTime',
                  'sectionGroupsUrl',
                  'sectionsUrl',
                  'parentNotebook',
                  'parentSectionGroup',
                  'sectionGroups',
                  'sections',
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
                  'parentNotebook',
                  'parentSectionGroup',
                  'sectionGroups',
                  'sections',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphSectionGroupSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdOnenoteSections: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
                'self',
                'self desc',
                'createdDateTime',
                'createdDateTime desc',
                'createdBy',
                'createdBy desc',
                'displayName',
                'displayName desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'isDefault',
                'isDefault desc',
                'links',
                'links desc',
                'pagesUrl',
                'pagesUrl desc',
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
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'isDefault',
                'links',
                'pagesUrl',
                'pages',
                'parentNotebook',
                'parentSectionGroup',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'pages', 'parentNotebook', 'parentSectionGroup'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphOnenoteSectionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdOnenoteSections: t.procedure
    .input(v.object({ 'site-id': v.string(), body: MicrosoftGraphOnenoteSectionSchema }))
    .output(MicrosoftGraphOnenoteSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteSectionsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteSectionsOnenoteSectionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'onenoteSection-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'isDefault',
                'links',
                'pagesUrl',
                'pages',
                'parentNotebook',
                'parentSectionGroup',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'pages', 'parentNotebook', 'parentSectionGroup'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphOnenoteSectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdOnenoteSectionsOnenoteSectionId: t.procedure
    .input(v.object({ 'site-id': v.string(), 'onenoteSection-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdOnenoteSectionsOnenoteSectionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'onenoteSection-id': v.string(),
        body: MicrosoftGraphOnenoteSectionSchema,
      }),
    )
    .output(MicrosoftGraphOnenoteSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdOnenoteSectionsOnenoteSectionIdMicrosoftGraphCopyToNotebook: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'onenoteSection-id': v.string(),
        groupId: v.optional(v.nullable(v.string())),
        id: v.optional(v.nullable(v.string())),
        renameAs: v.optional(v.nullable(v.string())),
        siteCollectionId: v.optional(v.nullable(v.string())),
        siteId: v.optional(v.nullable(v.string())),
      }),
    )
    .output(v.union([MicrosoftGraphOnenoteOperationSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdOnenoteSectionsOnenoteSectionIdMicrosoftGraphCopyToSectionGroup: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'onenoteSection-id': v.string(),
        groupId: v.optional(v.nullable(v.string())),
        id: v.optional(v.nullable(v.string())),
        renameAs: v.optional(v.nullable(v.string())),
        siteCollectionId: v.optional(v.nullable(v.string())),
        siteId: v.optional(v.nullable(v.string())),
      }),
    )
    .output(v.union([MicrosoftGraphOnenoteOperationSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteSectionsOnenoteSectionIdPages: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'onenoteSection-id': v.string(),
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
                'self',
                'self desc',
                'createdDateTime',
                'createdDateTime desc',
                'content',
                'content desc',
                'contentUrl',
                'contentUrl desc',
                'createdByAppId',
                'createdByAppId desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'level',
                'level desc',
                'links',
                'links desc',
                'order',
                'order desc',
                'title',
                'title desc',
                'userTags',
                'userTags desc',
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
                'self',
                'createdDateTime',
                'content',
                'contentUrl',
                'createdByAppId',
                'lastModifiedDateTime',
                'level',
                'links',
                'order',
                'title',
                'userTags',
                'parentNotebook',
                'parentSection',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'parentNotebook', 'parentSection'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphOnenotePageCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdOnenoteSectionsOnenoteSectionIdPages: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'onenoteSection-id': v.string(),
        body: MicrosoftGraphOnenotePageSchema,
      }),
    )
    .output(MicrosoftGraphOnenotePageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteSectionsOnenoteSectionIdPagesCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'onenoteSection-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteSectionsOnenoteSectionIdPagesOnenotePageId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'onenoteSection-id': v.string(),
        'onenotePage-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'self',
                'createdDateTime',
                'content',
                'contentUrl',
                'createdByAppId',
                'lastModifiedDateTime',
                'level',
                'links',
                'order',
                'title',
                'userTags',
                'parentNotebook',
                'parentSection',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'parentNotebook', 'parentSection'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphOnenotePageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdOnenoteSectionsOnenoteSectionIdPagesOnenotePageId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'onenoteSection-id': v.string(),
        'onenotePage-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdOnenoteSectionsOnenoteSectionIdPagesOnenotePageId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'onenoteSection-id': v.string(),
        'onenotePage-id': v.string(),
        body: MicrosoftGraphOnenotePageSchema,
      }),
    )
    .output(MicrosoftGraphOnenotePageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteSectionsOnenoteSectionIdPagesOnenotePageIdContent: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'onenoteSection-id': v.string(),
        'onenotePage-id': v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdOnenoteSectionsOnenoteSectionIdPagesOnenotePageIdContent: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'onenoteSection-id': v.string(),
        'onenotePage-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdOnenoteSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphCopyToSection:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
          groupId: v.optional(v.nullable(v.string())),
          id: v.optional(v.nullable(v.string())),
          siteCollectionId: v.optional(v.nullable(v.string())),
          siteId: v.optional(v.nullable(v.string())),
        }),
      )
      .output(v.union([MicrosoftGraphOnenoteOperationSchema, v.nullable(v.object({}))]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSitesSiteIdOnenoteSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphOnenotePatchContent:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'onenoteSection-id': v.string(),
          'onenotePage-id': v.string(),
          commands: v.optional(
            v.array(
              v.union([MicrosoftGraphOnenotePatchContentCommandSchema, v.nullable(v.object({}))]),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdOnenoteSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphPreview: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'onenoteSection-id': v.string(),
        'onenotePage-id': v.string(),
      }),
    )
    .output(v.union([MicrosoftGraphOnenotePagePreviewSchema, v.nullable(v.object({}))]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteSectionsOnenoteSectionIdPagesOnenotePageIdParentNotebook: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'onenoteSection-id': v.string(),
        'onenotePage-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'isDefault',
                'isShared',
                'links',
                'sectionGroupsUrl',
                'sectionsUrl',
                'userRole',
                'sectionGroups',
                'sections',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'sectionGroups', 'sections'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphNotebookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteSectionsOnenoteSectionIdPagesOnenotePageIdParentSection: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'onenoteSection-id': v.string(),
        'onenotePage-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'isDefault',
                'links',
                'pagesUrl',
                'pages',
                'parentNotebook',
                'parentSectionGroup',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'pages', 'parentNotebook', 'parentSectionGroup'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphOnenoteSectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteSectionsOnenoteSectionIdParentNotebook: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'onenoteSection-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'isDefault',
                'isShared',
                'links',
                'sectionGroupsUrl',
                'sectionsUrl',
                'userRole',
                'sectionGroups',
                'sections',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'sectionGroups', 'sections'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphNotebookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOnenoteSectionsOnenoteSectionIdParentSectionGroup: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'onenoteSection-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'self',
                'createdDateTime',
                'createdBy',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'sectionGroupsUrl',
                'sectionsUrl',
                'parentNotebook',
                'parentSectionGroup',
                'sectionGroups',
                'sections',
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
                'parentNotebook',
                'parentSectionGroup',
                'sectionGroups',
                'sections',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSectionGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOperations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  postSitesSiteIdOperations: t.procedure
    .input(v.object({ 'site-id': v.string(), body: MicrosoftGraphRichLongRunningOperationSchema }))
    .output(MicrosoftGraphRichLongRunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOperationsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdOperationsRichLongRunningOperationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  deleteSitesSiteIdOperationsRichLongRunningOperationId: t.procedure
    .input(v.object({ 'site-id': v.string(), 'richLongRunningOperation-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdOperationsRichLongRunningOperationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'richLongRunningOperation-id': v.string(),
        body: MicrosoftGraphRichLongRunningOperationSchema,
      }),
    )
    .output(MicrosoftGraphRichLongRunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdPermissions: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  postSitesSiteIdPermissions: t.procedure
    .input(v.object({ 'site-id': v.string(), body: MicrosoftGraphPermissionSchema }))
    .output(MicrosoftGraphPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdPermissionsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdPermissionsPermissionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  deleteSitesSiteIdPermissionsPermissionId: t.procedure
    .input(v.object({ 'site-id': v.string(), 'permission-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdPermissionsPermissionId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'permission-id': v.string(),
        body: MicrosoftGraphPermissionSchema,
      }),
    )
    .output(MicrosoftGraphPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdPermissionsPermissionIdMicrosoftGraphGrant: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
  getSitesSiteIdSites: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
                'displayName',
                'displayName desc',
                'error',
                'error desc',
                'root',
                'root desc',
                'sharepointIds',
                'sharepointIds desc',
                'siteCollection',
                'siteCollection desc',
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
    .output(MicrosoftGraphSiteCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdSitesCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdSitesSiteId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'site-id1': v.string(),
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
  getSitesSiteIdTermStore: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'defaultLanguageTag', 'languageTags', 'groups', 'sets'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'groups', 'sets'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreStoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStore: t.procedure
    .input(v.object({ 'site-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStore: t.procedure
    .input(v.object({ 'site-id': v.string(), body: MicrosoftGraphTermStoreStoreSchema }))
    .output(MicrosoftGraphTermStoreStoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroups: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'parentSiteId',
                'parentSiteId desc',
                'scope',
                'scope desc',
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
                'description',
                'displayName',
                'parentSiteId',
                'scope',
                'sets',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'sets'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreGroups: t.procedure
    .input(v.object({ 'site-id': v.string(), body: MicrosoftGraphTermStoreGroupSchema }))
    .output(MicrosoftGraphTermStoreGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'displayName',
                'parentSiteId',
                'scope',
                'sets',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'sets'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreGroupsGroupId: t.procedure
    .input(v.object({ 'site-id': v.string(), 'group-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoreGroupsGroupId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        body: MicrosoftGraphTermStoreGroupSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSets: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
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
                'description',
                'description desc',
                'localizedNames',
                'localizedNames desc',
                'properties',
                'properties desc',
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
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreGroupsGroupIdSets: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        body: MicrosoftGraphTermStoreSetSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreGroupsGroupIdSetsSetId: t.procedure
    .input(v.object({ 'site-id': v.string(), 'group-id': v.string(), 'set-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoreGroupsGroupIdSetsSetId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        body: MicrosoftGraphTermStoreSetSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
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
                'descriptions',
                'descriptions desc',
                'labels',
                'labels desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'properties',
                'properties desc',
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
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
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
                'descriptions',
                'descriptions desc',
                'labels',
                'labels desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'properties',
                'properties desc',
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
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermIdChildrenCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermIdChildrenTermId1Relations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermIdChildrenTermId1Relations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermIdChildrenTermId1RelationsCount:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          body: MicrosoftGraphTermStoreRelationSchema,
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermIdChildrenTermId1RelationsRelationIdFromTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermIdChildrenTermId1RelationsRelationIdSet:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'description',
                  'localizedNames',
                  'properties',
                  'children',
                  'parentGroup',
                  'relations',
                  'terms',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreSetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermIdChildrenTermId1RelationsRelationIdToTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermIdChildrenTermId1Set: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermIdRelationsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermIdRelationsRelationIdFromTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermIdRelationsRelationIdSet: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermIdRelationsRelationIdToTerm: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdChildrenTermIdSet: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdParentGroup: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'displayName',
                'parentSiteId',
                'scope',
                'sets',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'sets'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreGroupsGroupIdSetsSetIdParentGroup: t.procedure
    .input(v.object({ 'site-id': v.string(), 'group-id': v.string(), 'set-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoreGroupsGroupIdSetsSetIdParentGroup: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        body: MicrosoftGraphTermStoreGroupSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreGroupsGroupIdSetsSetIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdRelationsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreGroupsGroupIdSetsSetIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'relation-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoreGroupsGroupIdSetsSetIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'relation-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdRelationsRelationIdFromTerm: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdRelationsRelationIdSet: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdRelationsRelationIdToTerm: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTerms: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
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
                'descriptions',
                'descriptions desc',
                'labels',
                'labels desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'properties',
                'properties desc',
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
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTerms: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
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
                'descriptions',
                'descriptions desc',
                'labels',
                'labels desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'properties',
                'properties desc',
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
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermIdChildrenCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermIdChildrenTermId1Relations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermIdChildrenTermId1Relations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermIdChildrenTermId1RelationsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          body: MicrosoftGraphTermStoreRelationSchema,
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermIdChildrenTermId1RelationsRelationIdFromTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermIdChildrenTermId1RelationsRelationIdSet:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'description',
                  'localizedNames',
                  'properties',
                  'children',
                  'parentGroup',
                  'relations',
                  'terms',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreSetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermIdChildrenTermId1RelationsRelationIdToTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermIdChildrenTermId1Set: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermIdRelationsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermIdRelationsRelationIdFromTerm: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermIdRelationsRelationIdSet: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermIdRelationsRelationIdToTerm: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreGroupsGroupIdSetsSetIdTermsTermIdSet: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSets: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
                'description',
                'description desc',
                'localizedNames',
                'localizedNames desc',
                'properties',
                'properties desc',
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
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreSets: t.procedure
    .input(v.object({ 'site-id': v.string(), body: MicrosoftGraphTermStoreSetSchema }))
    .output(MicrosoftGraphTermStoreSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreSetsSetId: t.procedure
    .input(v.object({ 'site-id': v.string(), 'set-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoreSetsSetId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        body: MicrosoftGraphTermStoreSetSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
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
                'descriptions',
                'descriptions desc',
                'labels',
                'labels desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'properties',
                'properties desc',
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
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreSetsSetIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdChildrenCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdChildrenTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreSetsSetIdChildrenTermId: t.procedure
    .input(v.object({ 'site-id': v.string(), 'set-id': v.string(), 'term-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoreSetsSetIdChildrenTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdChildrenTermIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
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
                'descriptions',
                'descriptions desc',
                'labels',
                'labels desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'properties',
                'properties desc',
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
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreSetsSetIdChildrenTermIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdChildrenTermIdChildrenCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdChildrenTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreSetsSetIdChildrenTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoreSetsSetIdChildrenTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdChildrenTermIdChildrenTermId1Relations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreSetsSetIdChildrenTermIdChildrenTermId1Relations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdChildrenTermIdChildrenTermId1RelationsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdChildrenTermIdChildrenTermId1RelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreSetsSetIdChildrenTermIdChildrenTermId1RelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        'relation-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoreSetsSetIdChildrenTermIdChildrenTermId1RelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        'relation-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdChildrenTermIdChildrenTermId1RelationsRelationIdFromTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreSetsSetIdChildrenTermIdChildrenTermId1RelationsRelationIdSet: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdChildrenTermIdChildrenTermId1RelationsRelationIdToTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreSetsSetIdChildrenTermIdChildrenTermId1Set: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdChildrenTermIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreSetsSetIdChildrenTermIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdChildrenTermIdRelationsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdChildrenTermIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreSetsSetIdChildrenTermIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoreSetsSetIdChildrenTermIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdChildrenTermIdRelationsRelationIdFromTerm: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdChildrenTermIdRelationsRelationIdSet: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdChildrenTermIdRelationsRelationIdToTerm: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdChildrenTermIdSet: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroup: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'displayName',
                'parentSiteId',
                'scope',
                'sets',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'sets'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreSetsSetIdParentGroup: t.procedure
    .input(v.object({ 'site-id': v.string(), 'set-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoreSetsSetIdParentGroup: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        body: MicrosoftGraphTermStoreGroupSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSets: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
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
                'description',
                'description desc',
                'localizedNames',
                'localizedNames desc',
                'properties',
                'properties desc',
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
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreSetsSetIdParentGroupSets: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        body: MicrosoftGraphTermStoreSetSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1: t.procedure
    .input(v.object({ 'site-id': v.string(), 'set-id': v.string(), 'set-id1': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        body: MicrosoftGraphTermStoreSetSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1Children: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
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
                'descriptions',
                'descriptions desc',
                'labels',
                'labels desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'properties',
                'properties desc',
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
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1Children: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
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
                'descriptions',
                'descriptions desc',
                'labels',
                'labels desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'properties',
                'properties desc',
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
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenTermId1Relations:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenTermId1Relations:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          body: MicrosoftGraphTermStoreRelationSchema,
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenTermId1RelationsCount:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          body: MicrosoftGraphTermStoreRelationSchema,
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenTermId1RelationsRelationIdFromTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenTermId1RelationsRelationIdSet:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'description',
                  'localizedNames',
                  'properties',
                  'children',
                  'parentGroup',
                  'relations',
                  'terms',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreSetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenTermId1RelationsRelationIdToTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenTermId1Set: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermIdRelationsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermIdRelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermIdRelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermIdRelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
          body: MicrosoftGraphTermStoreRelationSchema,
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermIdRelationsRelationIdFromTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermIdRelationsRelationIdSet:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'description',
                  'localizedNames',
                  'properties',
                  'children',
                  'parentGroup',
                  'relations',
                  'terms',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreSetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermIdRelationsRelationIdToTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1ChildrenTermIdSet: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1Relations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1Relations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1RelationsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1RelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1RelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'relation-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1RelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'relation-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1RelationsRelationIdFromTerm: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1RelationsRelationIdSet: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1RelationsRelationIdToTerm: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1Terms: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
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
                'descriptions',
                'descriptions desc',
                'labels',
                'labels desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'properties',
                'properties desc',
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
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1Terms: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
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
                'descriptions',
                'descriptions desc',
                'labels',
                'labels desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'properties',
                'properties desc',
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
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenTermId1Relations:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenTermId1Relations:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          body: MicrosoftGraphTermStoreRelationSchema,
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenTermId1RelationsCount:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          body: MicrosoftGraphTermStoreRelationSchema,
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenTermId1RelationsRelationIdFromTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenTermId1RelationsRelationIdSet:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'description',
                  'localizedNames',
                  'properties',
                  'children',
                  'parentGroup',
                  'relations',
                  'terms',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreSetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenTermId1RelationsRelationIdToTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenTermId1Set: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermIdRelationsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermIdRelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermIdRelationsRelationIdFromTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermIdRelationsRelationIdSet:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'description',
                  'localizedNames',
                  'properties',
                  'children',
                  'parentGroup',
                  'relations',
                  'terms',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreSetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermIdRelationsRelationIdToTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoreSetsSetIdParentGroupSetsSetId1TermsTermIdSet: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreSetsSetIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdRelationsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreSetsSetIdRelationsRelationId: t.procedure
    .input(v.object({ 'site-id': v.string(), 'set-id': v.string(), 'relation-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoreSetsSetIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'relation-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdRelationsRelationIdFromTerm: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdRelationsRelationIdSet: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdRelationsRelationIdToTerm: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdTerms: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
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
                'descriptions',
                'descriptions desc',
                'labels',
                'labels desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'properties',
                'properties desc',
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
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreSetsSetIdTerms: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdTermsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdTermsTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreSetsSetIdTermsTermId: t.procedure
    .input(v.object({ 'site-id': v.string(), 'set-id': v.string(), 'term-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoreSetsSetIdTermsTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdTermsTermIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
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
                'descriptions',
                'descriptions desc',
                'labels',
                'labels desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'properties',
                'properties desc',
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
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreSetsSetIdTermsTermIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdTermsTermIdChildrenCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdTermsTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreSetsSetIdTermsTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoreSetsSetIdTermsTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdTermsTermIdChildrenTermId1Relations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreSetsSetIdTermsTermIdChildrenTermId1Relations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdTermsTermIdChildrenTermId1RelationsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdTermsTermIdChildrenTermId1RelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreSetsSetIdTermsTermIdChildrenTermId1RelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        'relation-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoreSetsSetIdTermsTermIdChildrenTermId1RelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        'relation-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdTermsTermIdChildrenTermId1RelationsRelationIdFromTerm: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdTermsTermIdChildrenTermId1RelationsRelationIdSet: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdTermsTermIdChildrenTermId1RelationsRelationIdToTerm: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdTermsTermIdChildrenTermId1Set: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdTermsTermIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoreSetsSetIdTermsTermIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdTermsTermIdRelationsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdTermsTermIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoreSetsSetIdTermsTermIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoreSetsSetIdTermsTermIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdTermsTermIdRelationsRelationIdFromTerm: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdTermsTermIdRelationsRelationIdSet: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdTermsTermIdRelationsRelationIdToTerm: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoreSetsSetIdTermsTermIdSet: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStores: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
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
                'defaultLanguageTag',
                'defaultLanguageTag desc',
                'languageTags',
                'languageTags desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'defaultLanguageTag', 'languageTags', 'groups', 'sets'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'groups', 'sets'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreStoreCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStores: t.procedure
    .input(v.object({ 'site-id': v.string(), body: MicrosoftGraphTermStoreStoreSchema }))
    .output(MicrosoftGraphTermStoreStoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'defaultLanguageTag', 'languageTags', 'groups', 'sets'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'groups', 'sets'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreStoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoresStoreId: t.procedure
    .input(v.object({ 'site-id': v.string(), 'store-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoresStoreId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        body: MicrosoftGraphTermStoreStoreSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreStoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroups: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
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
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'parentSiteId',
                'parentSiteId desc',
                'scope',
                'scope desc',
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
                'description',
                'displayName',
                'parentSiteId',
                'scope',
                'sets',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'sets'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoresStoreIdGroups: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        body: MicrosoftGraphTermStoreGroupSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'displayName',
                'parentSiteId',
                'scope',
                'sets',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'sets'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoresStoreIdGroupsGroupId: t.procedure
    .input(v.object({ 'site-id': v.string(), 'store-id': v.string(), 'group-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoresStoreIdGroupsGroupId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        body: MicrosoftGraphTermStoreGroupSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSets: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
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
                'description',
                'description desc',
                'localizedNames',
                'localizedNames desc',
                'properties',
                'properties desc',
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
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoresStoreIdGroupsGroupIdSets: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        body: MicrosoftGraphTermStoreSetSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        body: MicrosoftGraphTermStoreSetSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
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
                'descriptions',
                'descriptions desc',
                'labels',
                'labels desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'properties',
                'properties desc',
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
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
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
                'descriptions',
                'descriptions desc',
                'labels',
                'labels desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'properties',
                'properties desc',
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
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermIdChildrenCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermIdChildrenTermId1Relations:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermIdChildrenTermId1Relations:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          body: MicrosoftGraphTermStoreRelationSchema,
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermIdChildrenTermId1RelationsCount:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          body: MicrosoftGraphTermStoreRelationSchema,
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermIdChildrenTermId1RelationsRelationIdFromTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermIdChildrenTermId1RelationsRelationIdSet:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'description',
                  'localizedNames',
                  'properties',
                  'children',
                  'parentGroup',
                  'relations',
                  'terms',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreSetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermIdChildrenTermId1RelationsRelationIdToTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermIdChildrenTermId1Set: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermIdRelationsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermIdRelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermIdRelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermIdRelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
          body: MicrosoftGraphTermStoreRelationSchema,
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermIdRelationsRelationIdFromTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermIdRelationsRelationIdSet:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'description',
                  'localizedNames',
                  'properties',
                  'children',
                  'parentGroup',
                  'relations',
                  'terms',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreSetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermIdRelationsRelationIdToTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdChildrenTermIdSet: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdParentGroup: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'displayName',
                'parentSiteId',
                'scope',
                'sets',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'sets'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdParentGroup: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdParentGroup: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        body: MicrosoftGraphTermStoreGroupSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdRelationsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'relation-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'relation-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdRelationsRelationIdFromTerm: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdRelationsRelationIdSet: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdRelationsRelationIdToTerm: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTerms: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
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
                'descriptions',
                'descriptions desc',
                'labels',
                'labels desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'properties',
                'properties desc',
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
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTerms: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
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
                'descriptions',
                'descriptions desc',
                'labels',
                'labels desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'properties',
                'properties desc',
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
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermIdChildrenCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermIdChildrenTermId1Relations:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermIdChildrenTermId1Relations:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          body: MicrosoftGraphTermStoreRelationSchema,
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermIdChildrenTermId1RelationsCount:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          body: MicrosoftGraphTermStoreRelationSchema,
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermIdChildrenTermId1RelationsRelationIdFromTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermIdChildrenTermId1RelationsRelationIdSet:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'description',
                  'localizedNames',
                  'properties',
                  'children',
                  'parentGroup',
                  'relations',
                  'terms',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreSetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermIdChildrenTermId1RelationsRelationIdToTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermIdChildrenTermId1Set: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermIdRelationsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermIdRelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermIdRelationsRelationIdFromTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermIdRelationsRelationIdSet:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'description',
                  'localizedNames',
                  'properties',
                  'children',
                  'parentGroup',
                  'relations',
                  'terms',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreSetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermIdRelationsRelationIdToTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'group-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdGroupsGroupIdSetsSetIdTermsTermIdSet: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'group-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSets: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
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
                'description',
                'description desc',
                'localizedNames',
                'localizedNames desc',
                'properties',
                'properties desc',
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
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoresStoreIdSets: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        body: MicrosoftGraphTermStoreSetSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoresStoreIdSetsSetId: t.procedure
    .input(v.object({ 'site-id': v.string(), 'store-id': v.string(), 'set-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoresStoreIdSetsSetId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        body: MicrosoftGraphTermStoreSetSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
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
                'descriptions',
                'descriptions desc',
                'labels',
                'labels desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'properties',
                'properties desc',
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
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoresStoreIdSetsSetIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdChildrenCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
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
                'descriptions',
                'descriptions desc',
                'labels',
                'labels desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'properties',
                'properties desc',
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
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermIdChildrenCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermIdChildrenTermId1Relations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermIdChildrenTermId1Relations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermIdChildrenTermId1RelationsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          body: MicrosoftGraphTermStoreRelationSchema,
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermIdChildrenTermId1RelationsRelationIdFromTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermIdChildrenTermId1RelationsRelationIdSet:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'description',
                  'localizedNames',
                  'properties',
                  'children',
                  'parentGroup',
                  'relations',
                  'terms',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreSetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermIdChildrenTermId1RelationsRelationIdToTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermIdChildrenTermId1Set: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermIdRelationsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermIdRelationsRelationIdFromTerm: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermIdRelationsRelationIdSet: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermIdRelationsRelationIdToTerm: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdChildrenTermIdSet: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroup: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'displayName',
                'parentSiteId',
                'scope',
                'sets',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'sets'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoresStoreIdSetsSetIdParentGroup: t.procedure
    .input(v.object({ 'site-id': v.string(), 'store-id': v.string(), 'set-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoresStoreIdSetsSetIdParentGroup: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        body: MicrosoftGraphTermStoreGroupSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSets: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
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
                'description',
                'description desc',
                'localizedNames',
                'localizedNames desc',
                'properties',
                'properties desc',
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
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSets: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        body: MicrosoftGraphTermStoreSetSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        body: MicrosoftGraphTermStoreSetSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1Children: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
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
                'descriptions',
                'descriptions desc',
                'labels',
                'labels desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'properties',
                'properties desc',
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
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1Children: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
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
                'descriptions',
                'descriptions desc',
                'labels',
                'labels desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'properties',
                'properties desc',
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
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenCount:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenTermId1:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenTermId1:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenTermId1:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          body: MicrosoftGraphTermStoreTermSchema,
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenTermId1Relations:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenTermId1Relations:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          body: MicrosoftGraphTermStoreRelationSchema,
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenTermId1RelationsCount:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          body: MicrosoftGraphTermStoreRelationSchema,
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenTermId1RelationsRelationIdFromTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenTermId1RelationsRelationIdSet:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'description',
                  'localizedNames',
                  'properties',
                  'children',
                  'parentGroup',
                  'relations',
                  'terms',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreSetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenTermId1RelationsRelationIdToTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermIdChildrenTermId1Set:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'description',
                  'localizedNames',
                  'properties',
                  'children',
                  'parentGroup',
                  'relations',
                  'terms',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreSetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermIdRelationsCount:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermIdRelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermIdRelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermIdRelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
          body: MicrosoftGraphTermStoreRelationSchema,
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermIdRelationsRelationIdFromTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermIdRelationsRelationIdSet:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'description',
                  'localizedNames',
                  'properties',
                  'children',
                  'parentGroup',
                  'relations',
                  'terms',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreSetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermIdRelationsRelationIdToTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1ChildrenTermIdSet: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1Relations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1Relations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1RelationsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1RelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1RelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'relation-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1RelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'relation-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1RelationsRelationIdFromTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1RelationsRelationIdSet: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1RelationsRelationIdToTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1Terms: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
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
                'descriptions',
                'descriptions desc',
                'labels',
                'labels desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'properties',
                'properties desc',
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
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1Terms: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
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
                'descriptions',
                'descriptions desc',
                'labels',
                'labels desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'properties',
                'properties desc',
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
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenTermId1:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenTermId1:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenTermId1:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          body: MicrosoftGraphTermStoreTermSchema,
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenTermId1Relations:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenTermId1Relations:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          body: MicrosoftGraphTermStoreRelationSchema,
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenTermId1RelationsCount:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          body: MicrosoftGraphTermStoreRelationSchema,
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenTermId1RelationsRelationIdFromTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenTermId1RelationsRelationIdSet:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'description',
                  'localizedNames',
                  'properties',
                  'children',
                  'parentGroup',
                  'relations',
                  'terms',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreSetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenTermId1RelationsRelationIdToTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermIdChildrenTermId1Set:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'description',
                  'localizedNames',
                  'properties',
                  'children',
                  'parentGroup',
                  'relations',
                  'terms',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreSetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermIdRelationsCount:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermIdRelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermIdRelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermIdRelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
          body: MicrosoftGraphTermStoreRelationSchema,
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermIdRelationsRelationIdFromTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermIdRelationsRelationIdSet:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'description',
                  'localizedNames',
                  'properties',
                  'children',
                  'parentGroup',
                  'relations',
                  'terms',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreSetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermIdRelationsRelationIdToTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'set-id1': v.string(),
          'term-id': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdParentGroupSetsSetId1TermsTermIdSet: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'set-id1': v.string(),
        'term-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoresStoreIdSetsSetIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdRelationsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoresStoreIdSetsSetIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'relation-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoresStoreIdSetsSetIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'relation-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdRelationsRelationIdFromTerm: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdRelationsRelationIdSet: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdRelationsRelationIdToTerm: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdTerms: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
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
                'descriptions',
                'descriptions desc',
                'labels',
                'labels desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'properties',
                'properties desc',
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
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoresStoreIdSetsSetIdTerms: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdTermsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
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
                'descriptions',
                'descriptions desc',
                'labels',
                'labels desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'properties',
                'properties desc',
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
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermIdChildren: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermIdChildrenCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermIdChildrenTermId1: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        body: MicrosoftGraphTermStoreTermSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermIdChildrenTermId1Relations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermIdChildrenTermId1Relations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermIdChildrenTermId1RelationsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermIdChildrenTermId1RelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermIdChildrenTermId1RelationsRelationId:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          body: MicrosoftGraphTermStoreRelationSchema,
        }),
      )
      .output(MicrosoftGraphTermStoreRelationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermIdChildrenTermId1RelationsRelationIdFromTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermIdChildrenTermId1RelationsRelationIdSet:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'description',
                  'localizedNames',
                  'properties',
                  'children',
                  'parentGroup',
                  'relations',
                  'terms',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreSetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermIdChildrenTermId1RelationsRelationIdToTerm:
    t.procedure
      .input(
        v.object({
          'site-id': v.string(),
          'store-id': v.string(),
          'set-id': v.string(),
          'term-id': v.string(),
          'term-id1': v.string(),
          'relation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'descriptions',
                  'labels',
                  'lastModifiedDateTime',
                  'properties',
                  'children',
                  'relations',
                  'set',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'children', 'relations', 'set'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermStoreTermSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermIdChildrenTermId1Set: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'term-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'relationship', 'relationship desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermIdRelations: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermIdRelationsCount: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'relationship', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'fromTerm', 'set', 'toTerm'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermIdRelationsRelationId: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        body: MicrosoftGraphTermStoreRelationSchema,
      }),
    )
    .output(MicrosoftGraphTermStoreRelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermIdRelationsRelationIdFromTerm: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermIdRelationsRelationIdSet: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermIdRelationsRelationIdToTerm: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        'relation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'descriptions',
                'labels',
                'lastModifiedDateTime',
                'properties',
                'children',
                'relations',
                'set',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'relations', 'set'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTermStoresStoreIdSetsSetIdTermsTermIdSet: t.procedure
    .input(
      v.object({
        'site-id': v.string(),
        'store-id': v.string(),
        'set-id': v.string(),
        'term-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'localizedNames',
                'properties',
                'children',
                'parentGroup',
                'relations',
                'terms',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'children', 'parentGroup', 'relations', 'terms'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermStoreSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
