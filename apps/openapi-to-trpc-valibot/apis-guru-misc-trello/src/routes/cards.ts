import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const cardsRouter = t.router({
  postCards: t.procedure
    .input(
      v.object({
        key: v.string(),
        token: v.string(),
        closed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        desc: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        due: v.optional(v.pipe(v.string(), v.description('A date, or null'))),
        fileSource: v.optional(v.pipe(v.string(), v.description('A file'))),
        idAttachmentCover: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Id of the image attachment of this card to use as its cover, or null for no cover',
            ),
          ),
        ),
        idBoard: v.optional(
          v.pipe(v.string(), v.description('id of the board the card should be moved to')),
        ),
        idCardSource: v.optional(
          v.pipe(v.string(), v.description('The id of the card to copy into a new card.')),
        ),
        idLabels: v.optional(
          v.pipe(
            v.string(),
            v.description('A comma-separated list of objectIds, 24-character hex strings'),
          ),
        ),
        idList: v.optional(
          v.pipe(v.string(), v.description('id of the list that the card should be added to')),
        ),
        idMembers: v.optional(
          v.pipe(
            v.string(),
            v.description('A comma-separated list of objectIds, 24-character hex strings'),
          ),
        ),
        keepFromSource: v.optional(
          v.pipe(v.string(), v.description('Properties of the card to copy over from the source.')),
        ),
        labels: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the new card.  It isn&#39;t required if the name is being copied from provided by a URL, file or card that is being copied.',
            ),
          ),
        ),
        pos: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
        subscribed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        urlSource: v.optional(
          v.pipe(v.string(), v.description('A URL starting with http:// or https:// or null')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCard: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        actions: v.optional(v.string()),
        actions_entities: v.optional(v.string()),
        actions_display: v.optional(v.string()),
        actions_limit: v.optional(v.string(), '50'),
        action_fields: v.optional(v.string(), 'all'),
        action_memberCreator_fields: v.optional(
          v.string(),
          'avatarHash, fullName, initials and username',
        ),
        attachments: v.optional(v.string()),
        attachment_fields: v.optional(v.string(), 'all'),
        members: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        membersVoted: v.optional(v.string()),
        memberVoted_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        checkItemStates: v.optional(v.string()),
        checkItemState_fields: v.optional(v.string(), 'all'),
        checklists: v.optional(v.string(), 'none'),
        checklist_fields: v.optional(v.string(), 'all'),
        board: v.optional(v.string()),
        board_fields: v.optional(
          v.string(),
          'name, desc, descData, closed, idOrganization, pinned, url and prefs',
        ),
        list: v.optional(v.string()),
        list_fields: v.optional(v.string(), 'all'),
        stickers: v.optional(v.string()),
        sticker_fields: v.optional(v.string(), 'all'),
        fields: v.optional(
          v.string(),
          'badges, checkItemStates, closed, dateLastActivity, desc, descData, due, email, idBoard, idChecklists, idLabels, idList, idMembers, idShort, idAttachmentCover, manualCoverAttachment, labels, name, pos, shortUrl and url',
        ),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCard: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        closed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        desc: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        due: v.optional(v.pipe(v.string(), v.description('A date, or null'))),
        fileSource: v.optional(v.pipe(v.string(), v.description('A file'))),
        idAttachmentCover: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Id of the image attachment of this card to use as its cover, or null for no cover',
            ),
          ),
        ),
        idBoard: v.optional(
          v.pipe(v.string(), v.description('id of the board the card should be moved to')),
        ),
        idCardSource: v.optional(
          v.pipe(v.string(), v.description('The id of the card to copy into a new card.')),
        ),
        idLabels: v.optional(
          v.pipe(
            v.string(),
            v.description('A comma-separated list of objectIds, 24-character hex strings'),
          ),
        ),
        idList: v.optional(
          v.pipe(v.string(), v.description('id of the list that the card should be added to')),
        ),
        idMembers: v.optional(
          v.pipe(
            v.string(),
            v.description('A comma-separated list of objectIds, 24-character hex strings'),
          ),
        ),
        keepFromSource: v.optional(
          v.pipe(v.string(), v.description('Properties of the card to copy over from the source.')),
        ),
        labels: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the new card.  It isn&#39;t required if the name is being copied from provided by a URL, file or card that is being copied.',
            ),
          ),
        ),
        pos: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
        subscribed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        urlSource: v.optional(
          v.pipe(v.string(), v.description('A URL starting with http:// or https:// or null')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCard: t.procedure
    .input(v.object({ idCard: v.string(), key: v.string(), token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardActions: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        entities: v.optional(v.string()),
        display: v.optional(v.string()),
        filter: v.optional(v.string(), 'commentCard and updateCard:idList'),
        fields: v.optional(v.string(), 'all'),
        limit: v.optional(v.string(), '50'),
        format: v.optional(v.string(), 'list'),
        since: v.optional(v.string()),
        before: v.optional(v.string()),
        page: v.optional(v.string(), '0'),
        idModels: v.optional(v.string()),
        member: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        memberCreator: v.optional(v.string()),
        memberCreator_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardActionsComments: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        text: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardActionsIdActionComments: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        idAction: v.string(),
        key: v.string(),
        token: v.string(),
        text: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardActionsIdActionComments: t.procedure
    .input(
      v.object({ idCard: v.string(), idAction: v.string(), key: v.string(), token: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardAttachments: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        fields: v.optional(v.string(), 'all'),
        filter: v.optional(v.string()),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardAttachments: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        file: v.optional(v.pipe(v.string(), v.description('A file'))),
        mimeType: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 256')),
        ),
        name: v.optional(v.pipe(v.string(), v.description('a string with a length from 0 to 256'))),
        url: v.optional(
          v.pipe(v.string(), v.description('A URL starting with http:// or https:// or null')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardAttachmentsIdAttachment: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        idAttachment: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardAttachmentsIdAttachment: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        idAttachment: v.string(),
        key: v.string(),
        token: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardBoard: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardBoardField: t.procedure
    .input(v.object({ idCard: v.string(), field: v.string(), key: v.string(), token: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardCheckItemStates: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardChecklistIdChecklistCurrentCheckItemIdCheckItem: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        idChecklistCurrent: v.string(),
        idCheckItem: v.string(),
        key: v.string(),
        token: v.string(),
        idChecklist: v.optional(v.pipe(v.string(), v.description('An id, or null'))),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
        pos: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
        state: v.optional(
          v.pipe(v.string(), v.description('One of: complete, false, incomplete or true')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardChecklistIdChecklistCheckItem: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        idChecklist: v.string(),
        key: v.string(),
        token: v.string(),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
        pos: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardChecklistIdChecklistCheckItemIdCheckItem: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        idChecklist: v.string(),
        idCheckItem: v.string(),
        key: v.string(),
        token: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardChecklistIdChecklistCheckItemIdCheckItemConvertToCard: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        idChecklist: v.string(),
        idCheckItem: v.string(),
        key: v.string(),
        token: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemName: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        idChecklist: v.string(),
        idCheckItem: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemPos: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        idChecklist: v.string(),
        idCheckItem: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemState: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        idChecklist: v.string(),
        idCheckItem: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('One of: complete, false, incomplete or true')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardChecklists: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        cards: v.optional(v.string(), 'none'),
        card_fields: v.optional(v.string(), 'all'),
        checkItems: v.optional(v.string(), 'all'),
        checkItem_fields: v.optional(v.string(), 'name, nameData, pos and state'),
        filter: v.optional(v.string(), 'all'),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardChecklists: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        idChecklistSource: v.optional(
          v.pipe(
            v.string(),
            v.description('The id of the source checklist to copy into a new checklist.'),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The id of the checklist to add to the card, or null to create a new one.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardChecklistsIdChecklist: t.procedure
    .input(
      v.object({ idCard: v.string(), idChecklist: v.string(), key: v.string(), token: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardClosed: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardDesc: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardDue: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('A date, or null'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardIdAttachmentCover: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Id of the image attachment of this card to use as its cover, or null for no cover',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardIdBoard: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        idList: v.optional(
          v.pipe(
            v.string(),
            v.description('id of the list that the card should be moved to on the new board'),
          ),
        ),
        value: v.optional(
          v.pipe(v.string(), v.description('id of the board the card should be moved to')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardIdLabels: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('The id of the label to add'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardIdLabelsIdLabel: t.procedure
    .input(
      v.object({ idCard: v.string(), idLabel: v.string(), key: v.string(), token: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardIdList: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('id of the list the card should be moved to')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardIdMembers: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('The id of the member to add to the card')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardIdMembers: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('The id of the member to add to the card')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardIdMembersIdMember: t.procedure
    .input(
      v.object({ idCard: v.string(), idMember: v.string(), key: v.string(), token: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardLabels: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        color: v.optional(v.pipe(v.string(), v.description('A valid label color or null'))),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardLabels: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        color: v.optional(v.pipe(v.string(), v.description('A valid label color or null'))),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardLabelsColor: t.procedure
    .input(v.object({ idCard: v.string(), color: v.string(), key: v.string(), token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardList: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardListField: t.procedure
    .input(v.object({ idCard: v.string(), field: v.string(), key: v.string(), token: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardMarkAssociatedNotificationsRead: t.procedure
    .input(v.object({ idCard: v.string(), key: v.string(), token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardMembers: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardMembersVoted: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardMembersVoted: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description('The id of the member to vote &#39;yes&#39; on the card'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardMembersVotedIdMember: t.procedure
    .input(
      v.object({ idCard: v.string(), idMember: v.string(), key: v.string(), token: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardName: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardPos: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardStickers: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardStickers: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        image: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        left: v.optional(v.pipe(v.string(), v.description('undefined'))),
        rotate: v.optional(v.pipe(v.string(), v.description('undefined'))),
        top: v.optional(v.pipe(v.string(), v.description('undefined'))),
        zIndex: v.optional(
          v.pipe(v.string(), v.description('Valid Z values for stickers, must be an integer')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardStickersIdSticker: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        idSticker: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardStickersIdSticker: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        idSticker: v.string(),
        key: v.string(),
        token: v.string(),
        image: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        left: v.optional(v.pipe(v.string(), v.description('undefined'))),
        rotate: v.optional(v.pipe(v.string(), v.description('undefined'))),
        top: v.optional(v.pipe(v.string(), v.description('undefined'))),
        zIndex: v.optional(
          v.pipe(v.string(), v.description('Valid Z values for stickers, must be an integer')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardStickersIdSticker: t.procedure
    .input(
      v.object({ idCard: v.string(), idSticker: v.string(), key: v.string(), token: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardSubscribed: t.procedure
    .input(
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardField: t.procedure
    .input(v.object({ idCard: v.string(), field: v.string(), key: v.string(), token: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
