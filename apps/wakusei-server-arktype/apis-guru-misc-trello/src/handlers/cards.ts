import { os } from '@orpc/server'
import { type } from 'arktype'

export const postCards = os
  .route({
    method: 'POST',
    path: '/cards',
    tags: ['card'],
    summary: 'addCards()',
    successDescription: 'Success',
  })
  .input(
    type({
      key: type('string'),
      token: type('string'),
      'closed?': type('string').describe(' true or false'),
      'desc?': type('string').describe('a string with a length from 0 to 16384'),
      'due?': type('string').describe('A date, or null'),
      'fileSource?': type('string').describe('A file'),
      'idAttachmentCover?': type('string').describe(
        'Id of the image attachment of this card to use as its cover, or null for no cover',
      ),
      'idBoard?': type('string').describe('id of the board the card should be moved to'),
      'idCardSource?': type('string').describe('The id of the card to copy into a new card.'),
      'idLabels?': type('string').describe(
        'A comma-separated list of objectIds, 24-character hex strings',
      ),
      'idList?': type('string').describe('id of the list that the card should be added to'),
      'idMembers?': type('string').describe(
        'A comma-separated list of objectIds, 24-character hex strings',
      ),
      'keepFromSource?': type('string').describe(
        'Properties of the card to copy over from the source.',
      ),
      'labels?': type('string').describe(
        'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
      ),
      'name?': type('string').describe(
        'The name of the new card.  It isn&#39;t required if the name is being copied from provided by a URL, file or card that is being copied.',
      ),
      'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
      'subscribed?': type('string').describe(' true or false'),
      'urlSource?': type('string').describe('A URL starting with http:// or https:// or null'),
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
    type({
      idCard: type('string'),
      'actions?': type('string'),
      'actions_entities?': type('string'),
      'actions_display?': type('string'),
      'actions_limit?': type('string'),
      'action_fields?': type('string'),
      'action_memberCreator_fields?': type('string'),
      'attachments?': type('string'),
      'attachment_fields?': type('string'),
      'members?': type('string'),
      'member_fields?': type('string'),
      'membersVoted?': type('string'),
      'memberVoted_fields?': type('string'),
      'checkItemStates?': type('string'),
      'checkItemState_fields?': type('string'),
      'checklists?': type('string'),
      'checklist_fields?': type('string'),
      'board?': type('string'),
      'board_fields?': type('string'),
      'list?': type('string'),
      'list_fields?': type('string'),
      'stickers?': type('string'),
      'sticker_fields?': type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idCard: type('string'),
      key: type('string'),
      token: type('string'),
      'closed?': type('string').describe(' true or false'),
      'desc?': type('string').describe('a string with a length from 0 to 16384'),
      'due?': type('string').describe('A date, or null'),
      'fileSource?': type('string').describe('A file'),
      'idAttachmentCover?': type('string').describe(
        'Id of the image attachment of this card to use as its cover, or null for no cover',
      ),
      'idBoard?': type('string').describe('id of the board the card should be moved to'),
      'idCardSource?': type('string').describe('The id of the card to copy into a new card.'),
      'idLabels?': type('string').describe(
        'A comma-separated list of objectIds, 24-character hex strings',
      ),
      'idList?': type('string').describe('id of the list that the card should be added to'),
      'idMembers?': type('string').describe(
        'A comma-separated list of objectIds, 24-character hex strings',
      ),
      'keepFromSource?': type('string').describe(
        'Properties of the card to copy over from the source.',
      ),
      'labels?': type('string').describe(
        'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
      ),
      'name?': type('string').describe(
        'The name of the new card.  It isn&#39;t required if the name is being copied from provided by a URL, file or card that is being copied.',
      ),
      'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
      'subscribed?': type('string').describe(' true or false'),
      'urlSource?': type('string').describe('A URL starting with http:// or https:// or null'),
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
  .input(type({ idCard: type('string'), key: type('string'), token: type('string') }))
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
    type({
      idCard: type('string'),
      'entities?': type('string'),
      'display?': type('string'),
      'filter?': type('string'),
      'fields?': type('string'),
      'limit?': type('string'),
      'format?': type('string'),
      'since?': type('string'),
      'before?': type('string'),
      'page?': type('string'),
      'idModels?': type('string'),
      'member?': type('string'),
      'member_fields?': type('string'),
      'memberCreator?': type('string'),
      'memberCreator_fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idCard: type('string'),
      key: type('string'),
      token: type('string'),
      'text?': type('string').describe('a string with a length from 1 to 16384'),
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
    type({
      idCard: type('string'),
      idAction: type('string'),
      key: type('string'),
      token: type('string'),
      'text?': type('string').describe('a string with a length from 1 to 16384'),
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
  .input(
    type({
      idCard: type('string'),
      idAction: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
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
    type({
      idCard: type('string'),
      'fields?': type('string'),
      'filter?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idCard: type('string'),
      key: type('string'),
      token: type('string'),
      'file?': type('string').describe('A file'),
      'mimeType?': type('string').describe('a string with a length from 0 to 256'),
      'name?': type('string').describe('a string with a length from 0 to 256'),
      'url?': type('string').describe('A URL starting with http:// or https:// or null'),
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
    type({
      idCard: type('string'),
      idAttachment: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idCard: type('string'),
      idAttachment: type('string'),
      key: type('string'),
      token: type('string'),
    }),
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
    type({
      idCard: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
  .input(
    type({
      idCard: type('string'),
      field: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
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
    type({
      idCard: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idCard: type('string'),
      idChecklistCurrent: type('string'),
      idCheckItem: type('string'),
      key: type('string'),
      token: type('string'),
      'idChecklist?': type('string').describe('An id, or null'),
      'name?': type('string').describe('a string with a length from 1 to 16384'),
      'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
      'state?': type('string').describe('One of: complete, false, incomplete or true'),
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
    type({
      idCard: type('string'),
      idChecklist: type('string'),
      key: type('string'),
      token: type('string'),
      'name?': type('string').describe('a string with a length from 1 to 16384'),
      'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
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
    type({
      idCard: type('string'),
      idChecklist: type('string'),
      idCheckItem: type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idCard: type('string'),
      idChecklist: type('string'),
      idCheckItem: type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idCard: type('string'),
      idChecklist: type('string'),
      idCheckItem: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('a string with a length from 1 to 16384'),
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
    type({
      idCard: type('string'),
      idChecklist: type('string'),
      idCheckItem: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('A position. top , bottom , or a positive number.'),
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
    type({
      idCard: type('string'),
      idChecklist: type('string'),
      idCheckItem: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('One of: complete, false, incomplete or true'),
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
    type({
      idCard: type('string'),
      'cards?': type('string'),
      'card_fields?': type('string'),
      'checkItems?': type('string'),
      'checkItem_fields?': type('string'),
      'filter?': type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idCard: type('string'),
      key: type('string'),
      token: type('string'),
      'idChecklistSource?': type('string').describe(
        'The id of the source checklist to copy into a new checklist.',
      ),
      'name?': type('string').describe('a string with a length from 0 to 16384'),
      'value?': type('string').describe(
        'The id of the checklist to add to the card, or null to create a new one.',
      ),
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
    type({
      idCard: type('string'),
      idChecklist: type('string'),
      key: type('string'),
      token: type('string'),
    }),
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
    type({
      idCard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe(' true or false'),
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
    type({
      idCard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('a string with a length from 0 to 16384'),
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
    type({
      idCard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('A date, or null'),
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
    type({
      idCard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe(
        'Id of the image attachment of this card to use as its cover, or null for no cover',
      ),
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
    type({
      idCard: type('string'),
      key: type('string'),
      token: type('string'),
      'idList?': type('string').describe(
        'id of the list that the card should be moved to on the new board',
      ),
      'value?': type('string').describe('id of the board the card should be moved to'),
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
    type({
      idCard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('The id of the label to add'),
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
  .input(
    type({
      idCard: type('string'),
      idLabel: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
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
    type({
      idCard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('id of the list the card should be moved to'),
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
    type({
      idCard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('The id of the member to add to the card'),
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
    type({
      idCard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('The id of the member to add to the card'),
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
  .input(
    type({
      idCard: type('string'),
      idMember: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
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
    type({
      idCard: type('string'),
      key: type('string'),
      token: type('string'),
      'color?': type('string').describe('A valid label color or null'),
      'name?': type('string').describe('a string with a length from 0 to 16384'),
      'value?': type('string').describe(
        'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
      ),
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
    type({
      idCard: type('string'),
      key: type('string'),
      token: type('string'),
      'color?': type('string').describe('A valid label color or null'),
      'name?': type('string').describe('a string with a length from 0 to 16384'),
      'value?': type('string').describe(
        'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
      ),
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
  .input(
    type({
      idCard: type('string'),
      color: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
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
    type({
      idCard: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
  .input(
    type({
      idCard: type('string'),
      field: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdCardMarkAssociatedNotificationsRead = os
  .route({
    method: 'POST',
    path: '/cards/{idCard}/markAssociatedNotificationsRead',
    tags: ['card'],
    summary: 'addCardsMarkAssociatedNotificationsReadByIdCard()',
    successDescription: 'Success',
  })
  .input(type({ idCard: type('string'), key: type('string'), token: type('string') }))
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
    type({
      idCard: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idCard: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idCard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('The id of the member to vote &#39;yes&#39; on the card'),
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
  .input(
    type({
      idCard: type('string'),
      idMember: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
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
    type({
      idCard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('a string with a length from 1 to 16384'),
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
    type({
      idCard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('A position. top , bottom , or a positive number.'),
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
    type({
      idCard: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idCard: type('string'),
      key: type('string'),
      token: type('string'),
      'image?': type('string').describe('a string with a length from 0 to 16384'),
      'left?': type('string').describe('undefined'),
      'rotate?': type('string').describe('undefined'),
      'top?': type('string').describe('undefined'),
      'zIndex?': type('string').describe('Valid Z values for stickers, must be an integer'),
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
    type({
      idCard: type('string'),
      idSticker: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idCard: type('string'),
      idSticker: type('string'),
      key: type('string'),
      token: type('string'),
      'image?': type('string').describe('a string with a length from 0 to 16384'),
      'left?': type('string').describe('undefined'),
      'rotate?': type('string').describe('undefined'),
      'top?': type('string').describe('undefined'),
      'zIndex?': type('string').describe('Valid Z values for stickers, must be an integer'),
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
    type({
      idCard: type('string'),
      idSticker: type('string'),
      key: type('string'),
      token: type('string'),
    }),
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
    type({
      idCard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe(' true or false'),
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
  .input(
    type({
      idCard: type('string'),
      field: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
