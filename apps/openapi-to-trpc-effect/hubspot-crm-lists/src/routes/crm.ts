import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeFilters: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ jsonSchemaExamples: [null] }),
          listIds: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListsByIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmLists202609: t.procedure
    .input(Schema.toStandardSchemaV1(ListCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ListCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609Folders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folderId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))).annotate({
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFolderFetchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmLists202609Folders: t.procedure
    .input(Schema.toStandardSchemaV1(ListFolderCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ListFolderCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609FoldersMoveList: t.procedure
    .input(Schema.toStandardSchemaV1(ListMoveRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmLists202609FoldersFolderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ folderId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609FoldersFolderIdMoveNewParentFolderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folderId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          newParentFolderId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFolderFetchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609FoldersFolderIdRename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folderId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          newFolderName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFolderFetchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609Idmapping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          legacyListId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicMigrationMappingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmLists202609Idmapping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
          jsonSchemaExamples: [null],
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicBatchMigrationMappingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609ObjectTypeIdObjectTypeIdNameListName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          includeFilters: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFetchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmLists202609RecordsMembershipsBatchRead: t.procedure
    .input(Schema.toStandardSchemaV1(BatchInputRecordIdInputSchema))
    .output(Schema.toStandardSchemaV1(BatchResponseRecordIdWithMembershipsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609RecordsObjectTypeIdRecordIdMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          recordId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiCollectionResponseRecordListMembershipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmLists202609Search: t.procedure
    .input(Schema.toStandardSchemaV1(ListSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(ListSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609ListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          includeFilters: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFetchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmLists202609ListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ listId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609ListIdMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          before: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiCollectionResponseJoinTimeAndRecordIdSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmLists202609ListIdMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ listId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdMembershipsAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          body: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MembershipsUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdMembershipsAddAndRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          recordIdsToAdd: Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ).annotate({
            description:
              'An array of strings representing the unique identifiers of records to be added to the list.',
            jsonSchemaExamples: [null],
          }),
          recordIdsToRemove: Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ).annotate({
            description:
              'An array of strings representing the unique identifiers of records to be removed from the list.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MembershipsUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdMembershipsAddFromSourceListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          sourceListId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609ListIdMembershipsJoinOrder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          before: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiCollectionResponseJoinTimeAndRecordIdSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdMembershipsRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          body: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MembershipsUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ listId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609ListIdScheduleConversion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ listId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicListConversionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdScheduleConversion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ listId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicListConversionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmLists202609ListIdScheduleConversion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ listId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609ListIdSizeAndEditsHistoryBetween: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSizeAndEditHistoryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdUpdateListFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          enrollObjectsInWorkflows: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ jsonSchemaExamples: [null] }),
          filterBranch: Schema.Union([
            PublicOrFilterBranchSchema,
            PublicAndFilterBranchSchema,
            PublicNotAllFilterBranchSchema,
            PublicNotAnyFilterBranchSchema,
            PublicRestrictedFilterBranchSchema,
            PublicUnifiedEventsFilterBranchSchema,
            PublicAssociationFilterBranchSchema,
          ]).annotate({
            description:
              'A complex object that defines the structure and logic of the filters to be applied to the list. It can include various types of filter branches and filters, allowing for detailed and specific filtering criteria.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdUpdateListName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          includeFilters: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ jsonSchemaExamples: [null] }),
          listName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
