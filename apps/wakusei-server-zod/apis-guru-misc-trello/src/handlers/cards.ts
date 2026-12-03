import { os } from '@orpc/server'
import * as z from 'zod'

export const postCards = os
  .route({
    method: 'POST',
    path: '/cards',
    tags: ['card'],
    summary: 'addCards()',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdCard = os
  .route({
    method: 'GET',
    path: '/cards/{idCard}',
    tags: ['card'],
    summary: 'getCardsByIdCard()',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardsIdCard = os
  .route({
    method: 'PUT',
    path: '/cards/{idCard}',
    tags: ['card'],
    summary: 'updateCardsByIdCard()',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdCard = os
  .route({
    method: 'DELETE',
    path: '/cards/{idCard}',
    tags: ['card'],
    summary: 'deleteCardsByIdCard()',
    successDescription: 'Success',
  })
  .input(z.object({ idCard: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdCardActions = os
  .route({
    method: 'GET',
    path: '/cards/{idCard}/actions',
    tags: ['card'],
    summary: 'getCardsActionsByIdCard()',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdCardActionsComments = os
  .route({
    method: 'POST',
    path: '/cards/{idCard}/actions/comments',
    tags: ['card'],
    summary: 'addCardsActionsCommentsByIdCard()',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardsIdCardActionsIdActionComments = os
  .route({
    method: 'PUT',
    path: '/cards/{idCard}/actions/{idAction}/comments',
    tags: ['card'],
    summary: 'updateCardsActionsCommentsByIdCardByIdAction()',
    description: 'This can only be done by the original author of the comment.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdCardActionsIdActionComments = os
  .route({
    method: 'DELETE',
    path: '/cards/{idCard}/actions/{idAction}/comments',
    tags: ['card'],
    summary: 'deleteCardsActionsCommentsByIdCardByIdAction()',
    description:
      'This can only be done by the original author of the comment, or someone with higher permissions than the original author.',
    successDescription: 'Success',
  })
  .input(z.object({ idCard: z.string(), idAction: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdCardAttachments = os
  .route({
    method: 'GET',
    path: '/cards/{idCard}/attachments',
    tags: ['card'],
    summary: 'getCardsAttachmentsByIdCard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idCard: z.string(),
      fields: z.string().default('all').exactOptional(),
      filter: z.string().exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdCardAttachments = os
  .route({
    method: 'POST',
    path: '/cards/{idCard}/attachments',
    tags: ['card'],
    summary: 'addCardsAttachmentsByIdCard()',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdCardAttachmentsIdAttachment = os
  .route({
    method: 'GET',
    path: '/cards/{idCard}/attachments/{idAttachment}',
    tags: ['card'],
    summary: 'getCardsAttachmentsByIdCardByIdAttachment()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idCard: z.string(),
      idAttachment: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdCardAttachmentsIdAttachment = os
  .route({
    method: 'DELETE',
    path: '/cards/{idCard}/attachments/{idAttachment}',
    tags: ['card'],
    summary: 'deleteCardsAttachmentsByIdCardByIdAttachment()',
    successDescription: 'Success',
  })
  .input(
    z.object({ idCard: z.string(), idAttachment: z.string(), key: z.string(), token: z.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdCardBoard = os
  .route({
    method: 'GET',
    path: '/cards/{idCard}/board',
    tags: ['card'],
    summary: 'getCardsBoardByIdCard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idCard: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdCardBoardField = os
  .route({
    method: 'GET',
    path: '/cards/{idCard}/board/{field}',
    tags: ['card'],
    summary: 'getCardsBoardByIdCardByField()',
    successDescription: 'Success',
  })
  .input(z.object({ idCard: z.string(), field: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdCardCheckItemStates = os
  .route({
    method: 'GET',
    path: '/cards/{idCard}/checkItemStates',
    tags: ['card'],
    summary: 'getCardsCheckItemStatesByIdCard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idCard: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardsIdCardChecklistIdChecklistCurrentCheckItemIdCheckItem = os
  .route({
    method: 'PUT',
    path: '/cards/{idCard}/checklist/{idChecklistCurrent}/checkItem/{idCheckItem}',
    tags: ['card'],
    summary: 'updateCardsChecklistCheckItemByIdCardByIdChecklistCurrentByIdCheckItem()',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdCardChecklistIdChecklistCheckItem = os
  .route({
    method: 'POST',
    path: '/cards/{idCard}/checklist/{idChecklist}/checkItem',
    tags: ['card'],
    summary: 'addCardsChecklistCheckItemByIdCardByIdChecklist()',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdCardChecklistIdChecklistCheckItemIdCheckItem = os
  .route({
    method: 'DELETE',
    path: '/cards/{idCard}/checklist/{idChecklist}/checkItem/{idCheckItem}',
    tags: ['card'],
    summary: 'deleteCardsChecklistCheckItemByIdCardByIdChecklistByIdCheckItem()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idCard: z.string(),
      idChecklist: z.string(),
      idCheckItem: z.string(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdCardChecklistIdChecklistCheckItemIdCheckItemConvertToCard = os
  .route({
    method: 'POST',
    path: '/cards/{idCard}/checklist/{idChecklist}/checkItem/{idCheckItem}/convertToCard',
    tags: ['card'],
    summary: 'addCardsChecklistCheckItemConvertToCardByIdCardByIdChecklistByIdCheckItem()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idCard: z.string(),
      idChecklist: z.string(),
      idCheckItem: z.string(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemName = os
  .route({
    method: 'PUT',
    path: '/cards/{idCard}/checklist/{idChecklist}/checkItem/{idCheckItem}/name',
    tags: ['card'],
    summary: 'updateCardsChecklistCheckItemNameByIdCardByIdChecklistByIdCheckItem()',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemPos = os
  .route({
    method: 'PUT',
    path: '/cards/{idCard}/checklist/{idChecklist}/checkItem/{idCheckItem}/pos',
    tags: ['card'],
    summary: 'updateCardsChecklistCheckItemPosByIdCardByIdChecklistByIdCheckItem()',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemState = os
  .route({
    method: 'PUT',
    path: '/cards/{idCard}/checklist/{idChecklist}/checkItem/{idCheckItem}/state',
    tags: ['card'],
    summary: 'updateCardsChecklistCheckItemStateByIdCardByIdChecklistByIdCheckItem()',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdCardChecklists = os
  .route({
    method: 'GET',
    path: '/cards/{idCard}/checklists',
    tags: ['card'],
    summary: 'getCardsChecklistsByIdCard()',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdCardChecklists = os
  .route({
    method: 'POST',
    path: '/cards/{idCard}/checklists',
    tags: ['card'],
    summary: 'addCardsChecklistsByIdCard()',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdCardChecklistsIdChecklist = os
  .route({
    method: 'DELETE',
    path: '/cards/{idCard}/checklists/{idChecklist}',
    tags: ['card'],
    summary: 'deleteCardsChecklistsByIdCardByIdChecklist()',
    successDescription: 'Success',
  })
  .input(
    z.object({ idCard: z.string(), idChecklist: z.string(), key: z.string(), token: z.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardsIdCardClosed = os
  .route({
    method: 'PUT',
    path: '/cards/{idCard}/closed',
    tags: ['card'],
    summary: 'updateCardsClosedByIdCard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idCard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: ' true or false' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardsIdCardDesc = os
  .route({
    method: 'PUT',
    path: '/cards/{idCard}/desc',
    tags: ['card'],
    summary: 'updateCardsDescByIdCard()',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardsIdCardDue = os
  .route({
    method: 'PUT',
    path: '/cards/{idCard}/due',
    tags: ['card'],
    summary: 'updateCardsDueByIdCard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idCard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: 'A date, or null' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardsIdCardIdAttachmentCover = os
  .route({
    method: 'PUT',
    path: '/cards/{idCard}/idAttachmentCover',
    tags: ['card'],
    summary: 'updateCardsIdAttachmentCoverByIdCard()',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardsIdCardIdBoard = os
  .route({
    method: 'PUT',
    path: '/cards/{idCard}/idBoard',
    tags: ['card'],
    summary: 'updateCardsIdBoardByIdCard()',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdCardIdLabels = os
  .route({
    method: 'POST',
    path: '/cards/{idCard}/idLabels',
    tags: ['card'],
    summary: 'addCardsIdLabelsByIdCard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idCard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: 'The id of the label to add' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdCardIdLabelsIdLabel = os
  .route({
    method: 'DELETE',
    path: '/cards/{idCard}/idLabels/{idLabel}',
    tags: ['card'],
    summary: 'deleteCardsIdLabelsByIdCardByIdLabel()',
    successDescription: 'Success',
  })
  .input(z.object({ idCard: z.string(), idLabel: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardsIdCardIdList = os
  .route({
    method: 'PUT',
    path: '/cards/{idCard}/idList',
    tags: ['card'],
    summary: 'updateCardsIdListByIdCard()',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdCardIdMembers = os
  .route({
    method: 'POST',
    path: '/cards/{idCard}/idMembers',
    tags: ['card'],
    summary: 'addCardsIdMembersByIdCard()',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardsIdCardIdMembers = os
  .route({
    method: 'PUT',
    path: '/cards/{idCard}/idMembers',
    tags: ['card'],
    summary: 'updateCardsIdMembersByIdCard()',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdCardIdMembersIdMember = os
  .route({
    method: 'DELETE',
    path: '/cards/{idCard}/idMembers/{idMember}',
    tags: ['card'],
    summary: 'deleteCardsIdMembersByIdCardByIdMember()',
    successDescription: 'Success',
  })
  .input(z.object({ idCard: z.string(), idMember: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdCardLabels = os
  .route({
    method: 'POST',
    path: '/cards/{idCard}/labels',
    tags: ['card'],
    summary: 'addCardsLabelsByIdCard()',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardsIdCardLabels = os
  .route({
    method: 'PUT',
    path: '/cards/{idCard}/labels',
    tags: ['card'],
    summary: 'updateCardsLabelsByIdCard()',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdCardLabelsColor = os
  .route({
    method: 'DELETE',
    path: '/cards/{idCard}/labels/{color}',
    tags: ['card'],
    summary: 'deleteCardsLabelsByIdCardByColor()',
    successDescription: 'Success',
  })
  .input(z.object({ idCard: z.string(), color: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdCardList = os
  .route({
    method: 'GET',
    path: '/cards/{idCard}/list',
    tags: ['card'],
    summary: 'getCardsListByIdCard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idCard: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdCardListField = os
  .route({
    method: 'GET',
    path: '/cards/{idCard}/list/{field}',
    tags: ['card'],
    summary: 'getCardsListByIdCardByField()',
    successDescription: 'Success',
  })
  .input(z.object({ idCard: z.string(), field: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdCardMarkAssociatedNotificationsRead = os
  .route({
    method: 'POST',
    path: '/cards/{idCard}/markAssociatedNotificationsRead',
    tags: ['card'],
    summary: 'addCardsMarkAssociatedNotificationsReadByIdCard()',
    successDescription: 'Success',
  })
  .input(z.object({ idCard: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdCardMembers = os
  .route({
    method: 'GET',
    path: '/cards/{idCard}/members',
    tags: ['card'],
    summary: 'getCardsMembersByIdCard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idCard: z.string(),
      fields: z.string().default('avatarHash, fullName, initials and username').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdCardMembersVoted = os
  .route({
    method: 'GET',
    path: '/cards/{idCard}/membersVoted',
    tags: ['card'],
    summary: 'getCardsMembersVotedByIdCard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idCard: z.string(),
      fields: z.string().default('avatarHash, fullName, initials and username').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdCardMembersVoted = os
  .route({
    method: 'POST',
    path: '/cards/{idCard}/membersVoted',
    tags: ['card'],
    summary: 'addCardsMembersVotedByIdCard()',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdCardMembersVotedIdMember = os
  .route({
    method: 'DELETE',
    path: '/cards/{idCard}/membersVoted/{idMember}',
    tags: ['card'],
    summary: 'deleteCardsMembersVotedByIdCardByIdMember()',
    successDescription: 'Success',
  })
  .input(z.object({ idCard: z.string(), idMember: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardsIdCardName = os
  .route({
    method: 'PUT',
    path: '/cards/{idCard}/name',
    tags: ['card'],
    summary: 'updateCardsNameByIdCard()',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardsIdCardPos = os
  .route({
    method: 'PUT',
    path: '/cards/{idCard}/pos',
    tags: ['card'],
    summary: 'updateCardsPosByIdCard()',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdCardStickers = os
  .route({
    method: 'GET',
    path: '/cards/{idCard}/stickers',
    tags: ['card'],
    summary: 'getCardsStickersByIdCard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idCard: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdCardStickers = os
  .route({
    method: 'POST',
    path: '/cards/{idCard}/stickers',
    tags: ['card'],
    summary: 'addCardsStickersByIdCard()',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdCardStickersIdSticker = os
  .route({
    method: 'GET',
    path: '/cards/{idCard}/stickers/{idSticker}',
    tags: ['card'],
    summary: 'getCardsStickersByIdCardByIdSticker()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idCard: z.string(),
      idSticker: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardsIdCardStickersIdSticker = os
  .route({
    method: 'PUT',
    path: '/cards/{idCard}/stickers/{idSticker}',
    tags: ['card'],
    summary: 'updateCardsStickersByIdCardByIdSticker()',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdCardStickersIdSticker = os
  .route({
    method: 'DELETE',
    path: '/cards/{idCard}/stickers/{idSticker}',
    tags: ['card'],
    summary: 'deleteCardsStickersByIdCardByIdSticker()',
    successDescription: 'Success',
  })
  .input(
    z.object({ idCard: z.string(), idSticker: z.string(), key: z.string(), token: z.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardsIdCardSubscribed = os
  .route({
    method: 'PUT',
    path: '/cards/{idCard}/subscribed',
    tags: ['card'],
    summary: 'updateCardsSubscribedByIdCard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idCard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: ' true or false' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsIdCardField = os
  .route({
    method: 'GET',
    path: '/cards/{idCard}/{field}',
    tags: ['card'],
    summary: 'getCardsByIdCardByField()',
    successDescription: 'Success',
  })
  .input(z.object({ idCard: z.string(), field: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
