import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ApiCollectionResponseJoinTimeAndRecordIdSchema,
  ApiCollectionResponseRecordListMembershipSchema,
  BatchInputRecordIdInputSchema,
  BatchResponseRecordIdWithMembershipsSchema,
  ListCreateRequestSchema,
  ListCreateResponseSchema,
  ListFetchResponseSchema,
  ListFolderCreateRequestSchema,
  ListFolderCreateResponseSchema,
  ListFolderFetchResponseSchema,
  ListMoveRequestSchema,
  ListSearchRequestSchema,
  ListSearchResponseSchema,
  ListSizeAndEditHistoryResponseSchema,
  ListUpdateResponseSchema,
  ListsByIdResponseSchema,
  MembershipsUpdateResponseSchema,
  PublicAndFilterBranchSchema,
  PublicAssociationFilterBranchSchema,
  PublicBatchMigrationMappingSchema,
  PublicListConversionResponseSchema,
  PublicMigrationMappingSchema,
  PublicNotAllFilterBranchSchema,
  PublicNotAnyFilterBranchSchema,
  PublicOrFilterBranchSchema,
  PublicRestrictedFilterBranchSchema,
  PublicUnifiedEventsFilterBranchSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmLists202609: t.procedure
    .input(
      v.object({
        includeFilters: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
        listIds: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(ListsByIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmLists202609: t.procedure
    .input(ListCreateRequestSchema)
    .output(ListCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609Folders: t.procedure
    .input(
      v.object({ folderId: v.pipe(v.optional(v.string(), '0'), v.metadata({ examples: [null] })) }),
    )
    .output(ListFolderFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmLists202609Folders: t.procedure
    .input(ListFolderCreateRequestSchema)
    .output(ListFolderCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609FoldersMoveList: t.procedure.input(ListMoveRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteCrmLists202609FoldersFolderId: t.procedure
    .input(v.object({ folderId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609FoldersFolderIdMoveNewParentFolderId: t.procedure
    .input(
      v.object({
        folderId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        newParentFolderId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(ListFolderFetchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609FoldersFolderIdRename: t.procedure
    .input(
      v.object({
        folderId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        newFolderName: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(ListFolderFetchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609Idmapping: t.procedure
    .input(
      v.partial(v.object({ legacyListId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    )
    .output(PublicMigrationMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmLists202609Idmapping: t.procedure
    .input(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.metadata({ examples: [null] }),
      ),
    )
    .output(PublicBatchMigrationMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609ObjectTypeIdObjectTypeIdNameListName: t.procedure
    .input(
      v.object({
        listName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        includeFilters: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
      }),
    )
    .output(ListFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmLists202609RecordsMembershipsBatchRead: t.procedure
    .input(BatchInputRecordIdInputSchema)
    .output(BatchResponseRecordIdWithMembershipsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609RecordsObjectTypeIdRecordIdMemberships: t.procedure
    .input(
      v.object({
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        recordId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(ApiCollectionResponseRecordListMembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmLists202609Search: t.procedure
    .input(ListSearchRequestSchema)
    .output(ListSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609ListId: t.procedure
    .input(
      v.object({
        listId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        includeFilters: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
      }),
    )
    .output(ListFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmLists202609ListId: t.procedure
    .input(v.object({ listId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609ListIdMemberships: t.procedure
    .input(
      v.object({
        listId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        before: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            100,
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(ApiCollectionResponseJoinTimeAndRecordIdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmLists202609ListIdMemberships: t.procedure
    .input(v.object({ listId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdMembershipsAdd: t.procedure
    .input(
      v.object({
        listId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        body: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(MembershipsUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdMembershipsAddAndRemove: t.procedure
    .input(
      v.object({
        listId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        recordIdsToAdd: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An array of strings representing the unique identifiers of records to be added to the list.',
          ),
          v.metadata({ examples: [null] }),
        ),
        recordIdsToRemove: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An array of strings representing the unique identifiers of records to be removed from the list.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(MembershipsUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdMembershipsAddFromSourceListId: t.procedure
    .input(
      v.object({
        listId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        sourceListId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609ListIdMembershipsJoinOrder: t.procedure
    .input(
      v.object({
        listId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        before: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            100,
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(ApiCollectionResponseJoinTimeAndRecordIdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdMembershipsRemove: t.procedure
    .input(
      v.object({
        listId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        body: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(MembershipsUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdRestore: t.procedure
    .input(v.object({ listId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609ListIdScheduleConversion: t.procedure
    .input(v.object({ listId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .output(PublicListConversionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdScheduleConversion: t.procedure
    .input(v.object({ listId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .output(PublicListConversionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmLists202609ListIdScheduleConversion: t.procedure
    .input(v.object({ listId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609ListIdSizeAndEditsHistoryBetween: t.procedure
    .input(
      v.object({
        listId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        endDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        startDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(ListSizeAndEditHistoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdUpdateListFilters: t.procedure
    .input(
      v.object({
        listId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        enrollObjectsInWorkflows: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({ examples: [null] }),
        ),
        filterBranch: v.pipe(
          v.union([
            PublicOrFilterBranchSchema,
            PublicAndFilterBranchSchema,
            PublicNotAllFilterBranchSchema,
            PublicNotAnyFilterBranchSchema,
            PublicRestrictedFilterBranchSchema,
            PublicUnifiedEventsFilterBranchSchema,
            PublicAssociationFilterBranchSchema,
          ]),
          v.description(
            'A complex object that defines the structure and logic of the filters to be applied to the list. It can include various types of filter branches and filters, allowing for detailed and specific filtering criteria.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(ListUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdUpdateListName: t.procedure
    .input(
      v.object({
        listId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        includeFilters: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
        listName: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(ListUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
