import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const cardsRouter = t.router({
  postCards: t.procedure
    .input(
      z.object({
        key: z.string(),
        token: z.string(),
        closed: z.string().meta({ description: ' true or false' }).exactOptional(),
        desc: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        due: z.string().meta({ description: 'A date, or null' }).exactOptional(),
        fileSource: z.string().meta({ description: 'A file' }).exactOptional(),
        idAttachmentCover: z
          .string()
          .meta({
            description:
              'Id of the image attachment of this card to use as its cover, or null for no cover',
          })
          .exactOptional(),
        idBoard: z
          .string()
          .meta({ description: 'id of the board the card should be moved to' })
          .exactOptional(),
        idCardSource: z
          .string()
          .meta({ description: 'The id of the card to copy into a new card.' })
          .exactOptional(),
        idLabels: z
          .string()
          .meta({ description: 'A comma-separated list of objectIds, 24-character hex strings' })
          .exactOptional(),
        idList: z
          .string()
          .meta({ description: 'id of the list that the card should be added to' })
          .exactOptional(),
        idMembers: z
          .string()
          .meta({ description: 'A comma-separated list of objectIds, 24-character hex strings' })
          .exactOptional(),
        keepFromSource: z
          .string()
          .meta({ description: 'Properties of the card to copy over from the source.' })
          .exactOptional(),
        labels: z
          .string()
          .meta({
            description:
              'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the new card.  It isn&#39;t required if the name is being copied from provided by a URL, file or card that is being copied.',
          })
          .exactOptional(),
        pos: z
          .string()
          .meta({ description: 'A position. top , bottom , or a positive number.' })
          .exactOptional(),
        subscribed: z.string().meta({ description: ' true or false' }).exactOptional(),
        urlSource: z
          .string()
          .meta({ description: 'A URL starting with http:// or https:// or null' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCard: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        actions: z.string().exactOptional(),
        actions_entities: z.string().exactOptional(),
        actions_display: z.string().exactOptional(),
        actions_limit: z.string().default('50').exactOptional(),
        action_fields: z.string().default('all').exactOptional(),
        action_memberCreator_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        attachments: z.string().exactOptional(),
        attachment_fields: z.string().default('all').exactOptional(),
        members: z.string().exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        membersVoted: z.string().exactOptional(),
        memberVoted_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        checkItemStates: z.string().exactOptional(),
        checkItemState_fields: z.string().default('all').exactOptional(),
        checklists: z.string().default('none').exactOptional(),
        checklist_fields: z.string().default('all').exactOptional(),
        board: z.string().exactOptional(),
        board_fields: z
          .string()
          .default('name, desc, descData, closed, idOrganization, pinned, url and prefs')
          .exactOptional(),
        list: z.string().exactOptional(),
        list_fields: z.string().default('all').exactOptional(),
        stickers: z.string().exactOptional(),
        sticker_fields: z.string().default('all').exactOptional(),
        fields: z
          .string()
          .default(
            'badges, checkItemStates, closed, dateLastActivity, desc, descData, due, email, idBoard, idChecklists, idLabels, idList, idMembers, idShort, idAttachmentCover, manualCoverAttachment, labels, name, pos, shortUrl and url',
          )
          .exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCard: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        closed: z.string().meta({ description: ' true or false' }).exactOptional(),
        desc: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        due: z.string().meta({ description: 'A date, or null' }).exactOptional(),
        fileSource: z.string().meta({ description: 'A file' }).exactOptional(),
        idAttachmentCover: z
          .string()
          .meta({
            description:
              'Id of the image attachment of this card to use as its cover, or null for no cover',
          })
          .exactOptional(),
        idBoard: z
          .string()
          .meta({ description: 'id of the board the card should be moved to' })
          .exactOptional(),
        idCardSource: z
          .string()
          .meta({ description: 'The id of the card to copy into a new card.' })
          .exactOptional(),
        idLabels: z
          .string()
          .meta({ description: 'A comma-separated list of objectIds, 24-character hex strings' })
          .exactOptional(),
        idList: z
          .string()
          .meta({ description: 'id of the list that the card should be added to' })
          .exactOptional(),
        idMembers: z
          .string()
          .meta({ description: 'A comma-separated list of objectIds, 24-character hex strings' })
          .exactOptional(),
        keepFromSource: z
          .string()
          .meta({ description: 'Properties of the card to copy over from the source.' })
          .exactOptional(),
        labels: z
          .string()
          .meta({
            description:
              'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the new card.  It isn&#39;t required if the name is being copied from provided by a URL, file or card that is being copied.',
          })
          .exactOptional(),
        pos: z
          .string()
          .meta({ description: 'A position. top , bottom , or a positive number.' })
          .exactOptional(),
        subscribed: z.string().meta({ description: ' true or false' }).exactOptional(),
        urlSource: z
          .string()
          .meta({ description: 'A URL starting with http:// or https:// or null' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCard: t.procedure
    .input(z.object({ idCard: z.string(), key: z.string(), token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardActions: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        entities: z.string().exactOptional(),
        display: z.string().exactOptional(),
        filter: z.string().default('commentCard and updateCard:idList').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        limit: z.string().default('50').exactOptional(),
        format: z.string().default('list').exactOptional(),
        since: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page: z.string().default('0').exactOptional(),
        idModels: z.string().exactOptional(),
        member: z.string().exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        memberCreator: z.string().exactOptional(),
        memberCreator_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardActionsComments: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        text: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardActionsIdActionComments: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        idAction: z.string(),
        key: z.string(),
        token: z.string(),
        text: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardActionsIdActionComments: t.procedure
    .input(
      z.object({ idCard: z.string(), idAction: z.string(), key: z.string(), token: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardAttachments: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        fields: z.string().default('all').exactOptional(),
        filter: z.string().exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardAttachments: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        file: z.string().meta({ description: 'A file' }).exactOptional(),
        mimeType: z
          .string()
          .meta({ description: 'a string with a length from 0 to 256' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 0 to 256' })
          .exactOptional(),
        url: z
          .string()
          .meta({ description: 'A URL starting with http:// or https:// or null' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardAttachmentsIdAttachment: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        idAttachment: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardAttachmentsIdAttachment: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        idAttachment: z.string(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardBoard: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardBoardField: t.procedure
    .input(z.object({ idCard: z.string(), field: z.string(), key: z.string(), token: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardCheckItemStates: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardChecklistIdChecklistCurrentCheckItemIdCheckItem: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        idChecklistCurrent: z.string(),
        idCheckItem: z.string(),
        key: z.string(),
        token: z.string(),
        idChecklist: z.string().meta({ description: 'An id, or null' }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
        pos: z
          .string()
          .meta({ description: 'A position. top , bottom , or a positive number.' })
          .exactOptional(),
        state: z
          .string()
          .meta({ description: 'One of: complete, false, incomplete or true' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardChecklistIdChecklistCheckItem: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        idChecklist: z.string(),
        key: z.string(),
        token: z.string(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
        pos: z
          .string()
          .meta({ description: 'A position. top , bottom , or a positive number.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardChecklistIdChecklistCheckItemIdCheckItem: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        idChecklist: z.string(),
        idCheckItem: z.string(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardChecklistIdChecklistCheckItemIdCheckItemConvertToCard: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        idChecklist: z.string(),
        idCheckItem: z.string(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemName: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        idChecklist: z.string(),
        idCheckItem: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemPos: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        idChecklist: z.string(),
        idCheckItem: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'A position. top , bottom , or a positive number.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemState: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        idChecklist: z.string(),
        idCheckItem: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'One of: complete, false, incomplete or true' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardChecklists: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        cards: z.string().default('none').exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        checkItems: z.string().default('all').exactOptional(),
        checkItem_fields: z.string().default('name, nameData, pos and state').exactOptional(),
        filter: z.string().default('all').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardChecklists: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        idChecklistSource: z
          .string()
          .meta({ description: 'The id of the source checklist to copy into a new checklist.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        value: z
          .string()
          .meta({
            description: 'The id of the checklist to add to the card, or null to create a new one.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardChecklistsIdChecklist: t.procedure
    .input(
      z.object({ idCard: z.string(), idChecklist: z.string(), key: z.string(), token: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardClosed: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardDesc: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardDue: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'A date, or null' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardIdAttachmentCover: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({
            description:
              'Id of the image attachment of this card to use as its cover, or null for no cover',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardIdBoard: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        idList: z
          .string()
          .meta({ description: 'id of the list that the card should be moved to on the new board' })
          .exactOptional(),
        value: z
          .string()
          .meta({ description: 'id of the board the card should be moved to' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardIdLabels: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'The id of the label to add' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardIdLabelsIdLabel: t.procedure
    .input(
      z.object({ idCard: z.string(), idLabel: z.string(), key: z.string(), token: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardIdList: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'id of the list the card should be moved to' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardIdMembers: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'The id of the member to add to the card' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardIdMembers: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'The id of the member to add to the card' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardIdMembersIdMember: t.procedure
    .input(
      z.object({ idCard: z.string(), idMember: z.string(), key: z.string(), token: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardLabels: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        color: z.string().meta({ description: 'A valid label color or null' }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        value: z
          .string()
          .meta({
            description:
              'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardLabels: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        color: z.string().meta({ description: 'A valid label color or null' }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        value: z
          .string()
          .meta({
            description:
              'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardLabelsColor: t.procedure
    .input(z.object({ idCard: z.string(), color: z.string(), key: z.string(), token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardList: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardListField: t.procedure
    .input(z.object({ idCard: z.string(), field: z.string(), key: z.string(), token: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardMarkAssociatedNotificationsRead: t.procedure
    .input(z.object({ idCard: z.string(), key: z.string(), token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardMembers: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        fields: z.string().default('avatarHash, fullName, initials and username').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardMembersVoted: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        fields: z.string().default('avatarHash, fullName, initials and username').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardMembersVoted: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'The id of the member to vote &#39;yes&#39; on the card' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardMembersVotedIdMember: t.procedure
    .input(
      z.object({ idCard: z.string(), idMember: z.string(), key: z.string(), token: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardName: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardPos: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'A position. top , bottom , or a positive number.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardStickers: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardStickers: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        image: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        left: z.string().meta({ description: 'undefined' }).exactOptional(),
        rotate: z.string().meta({ description: 'undefined' }).exactOptional(),
        top: z.string().meta({ description: 'undefined' }).exactOptional(),
        zIndex: z
          .string()
          .meta({ description: 'Valid Z values for stickers, must be an integer' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardStickersIdSticker: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        idSticker: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardStickersIdSticker: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        idSticker: z.string(),
        key: z.string(),
        token: z.string(),
        image: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        left: z.string().meta({ description: 'undefined' }).exactOptional(),
        rotate: z.string().meta({ description: 'undefined' }).exactOptional(),
        top: z.string().meta({ description: 'undefined' }).exactOptional(),
        zIndex: z
          .string()
          .meta({ description: 'Valid Z values for stickers, must be an integer' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardStickersIdSticker: t.procedure
    .input(
      z.object({ idCard: z.string(), idSticker: z.string(), key: z.string(), token: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardSubscribed: t.procedure
    .input(
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardField: t.procedure
    .input(z.object({ idCard: z.string(), field: z.string(), key: z.string(), token: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
