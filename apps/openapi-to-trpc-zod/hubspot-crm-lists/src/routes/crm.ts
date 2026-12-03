import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        includeFilters: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        listIds: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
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
      z.object({
        folderId: z
          .string()
          .default('0')
          .meta({ examples: [null] })
          .exactOptional(),
      }),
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
    .input(z.object({ folderId: z.string().meta({ examples: [null] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609FoldersFolderIdMoveNewParentFolderId: t.procedure
    .input(
      z.object({
        folderId: z.string().meta({ examples: [null] }),
        newParentFolderId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(ListFolderFetchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609FoldersFolderIdRename: t.procedure
    .input(
      z.object({
        folderId: z.string().meta({ examples: [null] }),
        newFolderName: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(ListFolderFetchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609Idmapping: t.procedure
    .input(
      z.object({
        legacyListId: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PublicMigrationMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmLists202609Idmapping: t.procedure
    .input(z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
    .output(PublicBatchMigrationMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609ObjectTypeIdObjectTypeIdNameListName: t.procedure
    .input(
      z.object({
        listName: z.string().meta({ examples: [null] }),
        objectTypeId: z.string().meta({ examples: [null] }),
        includeFilters: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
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
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        recordId: z.string().meta({ examples: [null] }),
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
      z.object({
        listId: z.string().meta({ examples: [null] }),
        includeFilters: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(ListFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmLists202609ListId: t.procedure
    .input(z.object({ listId: z.string().meta({ examples: [null] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609ListIdMemberships: t.procedure
    .input(
      z.object({
        listId: z.string().meta({ examples: [null] }),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        before: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .default(100)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(ApiCollectionResponseJoinTimeAndRecordIdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmLists202609ListIdMemberships: t.procedure
    .input(z.object({ listId: z.string().meta({ examples: [null] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdMembershipsAdd: t.procedure
    .input(
      z.object({
        listId: z.string().meta({ examples: [null] }),
        body: z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }),
      }),
    )
    .output(MembershipsUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdMembershipsAddAndRemove: t.procedure
    .input(
      z.object({
        listId: z.string().meta({ examples: [null] }),
        recordIdsToAdd: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'An array of strings representing the unique identifiers of records to be added to the list.',
            examples: [null],
          }),
        recordIdsToRemove: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'An array of strings representing the unique identifiers of records to be removed from the list.',
            examples: [null],
          }),
      }),
    )
    .output(MembershipsUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdMembershipsAddFromSourceListId: t.procedure
    .input(
      z.object({
        listId: z.string().meta({ examples: [null] }),
        sourceListId: z.string().meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609ListIdMembershipsJoinOrder: t.procedure
    .input(
      z.object({
        listId: z.string().meta({ examples: [null] }),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        before: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .default(100)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(ApiCollectionResponseJoinTimeAndRecordIdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdMembershipsRemove: t.procedure
    .input(
      z.object({
        listId: z.string().meta({ examples: [null] }),
        body: z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }),
      }),
    )
    .output(MembershipsUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdRestore: t.procedure
    .input(z.object({ listId: z.string().meta({ examples: [null] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609ListIdScheduleConversion: t.procedure
    .input(z.object({ listId: z.string().meta({ examples: [null] }) }))
    .output(PublicListConversionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdScheduleConversion: t.procedure
    .input(z.object({ listId: z.string().meta({ examples: [null] }) }))
    .output(PublicListConversionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmLists202609ListIdScheduleConversion: t.procedure
    .input(z.object({ listId: z.string().meta({ examples: [null] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609ListIdSizeAndEditsHistoryBetween: t.procedure
    .input(
      z.object({
        listId: z.string().meta({ examples: [null] }),
        endDate: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        startDate: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(ListSizeAndEditHistoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdUpdateListFilters: t.procedure
    .input(
      z.object({
        listId: z.string().meta({ examples: [null] }),
        enrollObjectsInWorkflows: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        filterBranch: z
          .xor([
            PublicOrFilterBranchSchema,
            PublicAndFilterBranchSchema,
            PublicNotAllFilterBranchSchema,
            PublicNotAnyFilterBranchSchema,
            PublicRestrictedFilterBranchSchema,
            PublicUnifiedEventsFilterBranchSchema,
            PublicAssociationFilterBranchSchema,
          ])
          .meta({
            description:
              'A complex object that defines the structure and logic of the filters to be applied to the list. It can include various types of filter branches and filters, allowing for detailed and specific filtering criteria.',
            examples: [null],
          }),
      }),
    )
    .output(ListUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdUpdateListName: t.procedure
    .input(
      z.object({
        listId: z.string().meta({ examples: [null] }),
        includeFilters: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        listName: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(ListUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
