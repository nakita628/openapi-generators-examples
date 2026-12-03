import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddParticipantsSearchResultSchema,
  BasicSearchResultSchema,
  DirectoryResultSchema,
  FlaggedItemsResultSchema,
  GetSpacesResultSchema,
  LabelIdsSchema,
  ParticipantAddResultSchema,
  ParticipantSpaceWrapperSchema,
  ParticipantsImportDataResultSchema,
  ParticipantsLikeResultSchema,
  ParticipantsSearchResultLargeSchema,
  ParticipantsSearchResultSchema,
  SpacePinnedTopicSchema,
  SpaceReplySchema,
  SpaceSearchResultDetailedBackSchema,
  SpaceTopicSchema,
  SpaceTopicWithRepliesSchema,
} from '../components'

const t = initTRPC.create()

export const spacesRouter = t.router({
  getSpaces: t.procedure
    .input(
      z.object({
        timestamp: z.iso.datetime({ offset: true }).exactOptional(),
        numberOfResults: z.number().min(0).max(255).exactOptional(),
      }),
    )
    .output(GetSpacesResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesCreate: t.procedure.output(ParticipantSpaceWrapperSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSpacesDirectory: t.procedure
    .input(
      z.object({
        sortBy: z
          .enum(['LAST_CONTENT', 'NAME', 'NUMBER_OF_USERS', 'CREATION_DATE'])
          .default('LAST_CONTENT'),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).default('ASCENDING'),
        filter: z
          .enum(['NONE', 'JOINED', 'REQUESTED', 'OPEN', 'CLOSED', 'NOT_JOINED_REQUESTED'])
          .default('NONE'),
        query: z.string().max(2048).exactOptional(),
        pagePointer: z.string().max(2048).exactOptional(),
        numberOfResults: z.number().min(0).max(255).default(25).exactOptional(),
      }),
    )
    .output(DirectoryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesExistsName: t.procedure.input(z.object({ name: z.string().max(2048) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSpacesFlagItemId: t.procedure
    .input(z.object({ itemId: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesFlagged: t.procedure
    .input(
      z.object({
        searchDirection: z.enum(['BEFORE', 'AFTER']).default('BEFORE'),
        timestamp: z.iso.datetime({ offset: true }),
        searchPointer: z.string().max(2048).exactOptional(),
        numberOfResults: z.number().min(0).max(255).default(25).exactOptional(),
      }),
    )
    .output(FlaggedItemsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIds: t.procedure
    .input(z.object({ ids: z.array(z.string().max(2048)) }))
    .output(GetSpacesResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesItemItemId: t.procedure
    .input(z.object({ itemId: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesLikeItemId: t.procedure
    .input(z.object({ itemId: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesLikesItemId: t.procedure
    .input(
      z.object({
        itemId: z.string().max(2048),
        searchPointer: z.string().max(2048).exactOptional(),
        numberOfResults: z.number().min(0).max(255).default(25).exactOptional(),
      }),
    )
    .output(ParticipantsLikeResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesSearchAddRecent: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSpacesSearchCancelSearchId: t.procedure
    .input(z.object({ searchId: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSearchRecent: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSpacesSearchStartBasic: t.procedure
    .input(
      z.object({
        scope: z.enum(['ALL', 'SPACES', 'TOPICBY', 'FILES', 'TAGS', 'LABELS', 'DATE']),
        searchTerm: z.string().max(2048),
        startTime: z.iso.datetime({ offset: true }).exactOptional(),
        endTime: z.iso.datetime({ offset: true }).exactOptional(),
        prioritySpaces: z.array(z.string().max(2048)).exactOptional(),
      }),
    )
    .output(BasicSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSearchStartDetailed: t.procedure
    .input(
      z.object({
        scope: z.enum(['ALL', 'SPACES', 'TOPICBY', 'FILES', 'TAGS', 'LABELS', 'DATE']),
        searchTerm: z.string().max(2048),
        startTime: z.iso.datetime({ offset: true }).exactOptional(),
        endTime: z.iso.datetime({ offset: true }).exactOptional(),
        spaceId: z.string().max(2048),
        searchId: z.string().max(2048).exactOptional(),
      }),
    )
    .output(z.array(SpaceSearchResultDetailedBackSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesTopicTopicIdUpdateTags: t.procedure
    .input(z.object({ topicId: z.string().max(2048) }))
    .output(SpaceTopicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesUnflagItemId: t.procedure
    .input(z.object({ itemId: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesUnlikeItemId: t.procedure
    .input(z.object({ itemId: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesId: t.procedure
    .input(z.object({ id: z.string().max(2048) }))
    .output(ParticipantSpaceWrapperSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesId: t.procedure.input(z.object({ id: z.string().max(2048) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSpacesIdJoin: t.procedure
    .input(z.object({ id: z.string().max(2048) }))
    .output(ParticipantSpaceWrapperSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdLabelsAssign: t.procedure
    .input(z.object({ id: z.string().max(2048) }))
    .output(z.array(LabelIdsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdLabelsUnassign: t.procedure
    .input(z.object({ id: z.string().max(2048) }))
    .output(z.array(LabelIdsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdLeave: t.procedure.input(z.object({ id: z.string().max(2048) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSpacesIdParticipant: t.procedure
    .input(z.object({ id: z.string().max(2048) }))
    .output(z.array(ParticipantAddResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdParticipantRemove: t.procedure
    .input(z.object({ id: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdParticipants: t.procedure
    .input(
      z.object({
        id: z.string().max(2048),
        sortBy: z.enum(['DISPLAY_NAME', 'NAME', 'FIRST_NAME']).default('NAME'),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).default('ASCENDING'),
        filterType: z.enum(['NONE', 'ACCESS_TYPE', 'ROLE', 'STATE']),
        filterValue: z.string().max(2048).exactOptional(),
        query: z.string().max(2048).exactOptional(),
        searchPointer: z.string().max(2048).exactOptional(),
        numberOfResults: z.number().min(0).max(255).default(25).exactOptional(),
      }),
    )
    .output(ParticipantsSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdParticipantsPending: t.procedure
    .input(
      z.object({
        id: z.string().max(2048),
        searchPointer: z.string().max(2048).exactOptional(),
        numberOfResults: z.number().min(0).max(255).default(25).exactOptional(),
      }),
    )
    .output(ParticipantsSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPinnedTopics: t.procedure
    .input(z.object({ id: z.string().max(2048) }))
    .output(z.array(SpacePinnedTopicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdSearchParticipantsToAdd: t.procedure
    .input(z.object({ id: z.string().max(2048), query: z.string().max(2048) }))
    .output(z.array(AddParticipantsSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdSearchSpaceParticipants: t.procedure
    .input(z.object({ id: z.string().max(2048), query: z.string().max(2048) }))
    .output(z.array(ParticipantsSearchResultLargeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesIdUpdateTimestamp: t.procedure
    .input(z.object({ id: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesSpaceIdParticipant: t.procedure
    .input(z.object({ spaceId: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdParticipantImport: t.procedure
    .input(z.object({ spaceId: z.string().max(2048) }))
    .output(ParticipantsImportDataResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdParticipantRequest: t.procedure
    .input(z.object({ spaceId: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdParticipantParticipantIdDeny: t.procedure
    .input(z.object({ spaceId: z.string().max(2048), participantId: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdParticipantParticipantIdGrant: t.procedure
    .input(z.object({ spaceId: z.string().max(2048), participantId: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdTopic: t.procedure
    .input(z.object({ spaceId: z.string().max(2048) }))
    .output(SpaceTopicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdTopicTopicId: t.procedure
    .input(
      z.object({
        spaceId: z.string().max(2048),
        topicId: z.string().max(2048),
        numberOfReplies: z.number().min(0).max(255).default(25).exactOptional(),
      }),
    )
    .output(SpaceTopicWithRepliesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesSpaceIdTopicTopicId: t.procedure
    .input(z.object({ spaceId: z.string().max(2048), topicId: z.string().max(2048) }))
    .output(SpaceTopicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdTopicTopicIdReply: t.procedure
    .input(
      z.object({
        spaceId: z.string().max(2048),
        topicId: z.string().max(2048),
        searchDirection: z.enum(['BEFORE', 'AFTER']).default('BEFORE'),
        timestamp: z.iso.datetime({ offset: true }).exactOptional(),
        numberOfResults: z.number().min(0).max(255).default(25).exactOptional(),
      }),
    )
    .output(SpaceReplySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdTopicTopicIdReply: t.procedure
    .input(z.object({ spaceId: z.string().max(2048), topicId: z.string().max(2048) }))
    .output(SpaceReplySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesSpaceIdTopicTopicIdReplyReplyId: t.procedure
    .input(
      z.object({
        spaceId: z.string().max(2048),
        topicId: z.string().max(2048),
        replyId: z.string().max(2048),
      }),
    )
    .output(SpaceReplySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdTopics: t.procedure
    .input(
      z.object({
        spaceId: z.string().max(2048),
        searchDirection: z.enum(['BEFORE', 'AFTER']).default('BEFORE'),
        timestamp: z.iso.datetime({ offset: true }).exactOptional(),
        numberOfResults: z.number().min(0).max(255).default(25).exactOptional(),
      }),
    )
    .output(z.array(SpaceTopicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesSpaceIdWelcomeboxContent: t.procedure
    .input(z.object({ spaceId: z.string().max(2048), content: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesTopicIdPin: t.procedure
    .input(z.object({ topicId: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesTopicIdUnpin: t.procedure
    .input(z.object({ topicId: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
