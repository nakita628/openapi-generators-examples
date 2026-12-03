import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          timestamp: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          numberOfResults: v.pipe(v.number(), v.minValue(0), v.maxValue(255)),
        }),
      ),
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
      v.object({
        sortBy: v.optional(
          v.picklist(['LAST_CONTENT', 'NAME', 'NUMBER_OF_USERS', 'CREATION_DATE']),
          'LAST_CONTENT',
        ),
        sortOrder: v.optional(v.picklist(['ASCENDING', 'DESCENDING']), 'ASCENDING'),
        filter: v.optional(
          v.picklist(['NONE', 'JOINED', 'REQUESTED', 'OPEN', 'CLOSED', 'NOT_JOINED_REQUESTED']),
          'NONE',
        ),
        query: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pagePointer: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        numberOfResults: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(255)), 25),
      }),
    )
    .output(DirectoryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesExistsName: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesFlagItemId: t.procedure
    .input(v.object({ itemId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesFlagged: t.procedure
    .input(
      v.object({
        searchDirection: v.optional(v.picklist(['BEFORE', 'AFTER']), 'BEFORE'),
        timestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        searchPointer: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        numberOfResults: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(255)), 25),
      }),
    )
    .output(FlaggedItemsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIds: t.procedure
    .input(v.object({ ids: v.array(v.pipe(v.string(), v.maxCodePoints(2048))) }))
    .output(GetSpacesResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesItemItemId: t.procedure
    .input(v.object({ itemId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesLikeItemId: t.procedure
    .input(v.object({ itemId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesLikesItemId: t.procedure
    .input(
      v.object({
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
        searchPointer: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        numberOfResults: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(255)), 25),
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
    .input(v.object({ searchId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSearchRecent: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSpacesSearchStartBasic: t.procedure
    .input(
      v.object({
        scope: v.picklist(['ALL', 'SPACES', 'TOPICBY', 'FILES', 'TAGS', 'LABELS', 'DATE']),
        searchTerm: v.pipe(v.string(), v.maxCodePoints(2048)),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        prioritySpaces: v.optional(v.array(v.pipe(v.string(), v.maxCodePoints(2048)))),
      }),
    )
    .output(BasicSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSearchStartDetailed: t.procedure
    .input(
      v.object({
        scope: v.picklist(['ALL', 'SPACES', 'TOPICBY', 'FILES', 'TAGS', 'LABELS', 'DATE']),
        searchTerm: v.pipe(v.string(), v.maxCodePoints(2048)),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        searchId: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
      }),
    )
    .output(v.array(SpaceSearchResultDetailedBackSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesTopicTopicIdUpdateTags: t.procedure
    .input(v.object({ topicId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(SpaceTopicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesUnflagItemId: t.procedure
    .input(v.object({ itemId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesUnlikeItemId: t.procedure
    .input(v.object({ itemId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(ParticipantSpaceWrapperSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdJoin: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(ParticipantSpaceWrapperSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdLabelsAssign: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(v.array(LabelIdsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdLabelsUnassign: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(v.array(LabelIdsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdLeave: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdParticipant: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(v.array(ParticipantAddResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdParticipantRemove: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdParticipants: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.maxCodePoints(2048)),
        sortBy: v.optional(v.picklist(['DISPLAY_NAME', 'NAME', 'FIRST_NAME']), 'NAME'),
        sortOrder: v.optional(v.picklist(['ASCENDING', 'DESCENDING']), 'ASCENDING'),
        filterType: v.picklist(['NONE', 'ACCESS_TYPE', 'ROLE', 'STATE']),
        filterValue: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        query: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        searchPointer: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        numberOfResults: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(255)), 25),
      }),
    )
    .output(ParticipantsSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdParticipantsPending: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.maxCodePoints(2048)),
        searchPointer: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        numberOfResults: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(255)), 25),
      }),
    )
    .output(ParticipantsSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPinnedTopics: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(v.array(SpacePinnedTopicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdSearchParticipantsToAdd: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.maxCodePoints(2048)),
        query: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .output(v.array(AddParticipantsSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdSearchSpaceParticipants: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.maxCodePoints(2048)),
        query: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .output(v.array(ParticipantsSearchResultLargeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesIdUpdateTimestamp: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesSpaceIdParticipant: t.procedure
    .input(v.object({ spaceId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdParticipantImport: t.procedure
    .input(v.object({ spaceId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(ParticipantsImportDataResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdParticipantRequest: t.procedure
    .input(v.object({ spaceId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdParticipantParticipantIdDeny: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        participantId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdParticipantParticipantIdGrant: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        participantId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdTopic: t.procedure
    .input(v.object({ spaceId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(SpaceTopicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdTopicTopicId: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        topicId: v.pipe(v.string(), v.maxCodePoints(2048)),
        numberOfReplies: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(255)), 25),
      }),
    )
    .output(SpaceTopicWithRepliesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesSpaceIdTopicTopicId: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        topicId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .output(SpaceTopicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdTopicTopicIdReply: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        topicId: v.pipe(v.string(), v.maxCodePoints(2048)),
        searchDirection: v.optional(v.picklist(['BEFORE', 'AFTER']), 'BEFORE'),
        timestamp: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        numberOfResults: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(255)), 25),
      }),
    )
    .output(SpaceReplySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdTopicTopicIdReply: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        topicId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .output(SpaceReplySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesSpaceIdTopicTopicIdReplyReplyId: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        topicId: v.pipe(v.string(), v.maxCodePoints(2048)),
        replyId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .output(SpaceReplySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdTopics: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        searchDirection: v.optional(v.picklist(['BEFORE', 'AFTER']), 'BEFORE'),
        timestamp: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        numberOfResults: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(255)), 25),
      }),
    )
    .output(v.array(SpaceTopicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesSpaceIdWelcomeboxContent: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        content: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesTopicIdPin: t.procedure
    .input(v.object({ topicId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesTopicIdUnpin: t.procedure
    .input(v.object({ topicId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
