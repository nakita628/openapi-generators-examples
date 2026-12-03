import { os } from '@orpc/server'
import * as v from 'valibot'

export const postCards = os
  .route({
    method: 'POST',
    path: '/cards',
    tags: ['card'],
    summary: 'addCards()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      key: v.string(),
      token: v.string(),
      closed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      desc: v.optional(v.pipe(v.string(), v.description('a string with a length from 0 to 16384'))),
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
    v.object({
      idCard: v.string(),
      actions: v.optional(v.string()),
      actions_entities: v.optional(v.string()),
      actions_display: v.optional(v.string()),
      actions_limit: v.optional(v.optional(v.string(), '50')),
      action_fields: v.optional(v.optional(v.string(), 'all')),
      action_memberCreator_fields: v.optional(
        v.optional(v.string(), 'avatarHash, fullName, initials and username'),
      ),
      attachments: v.optional(v.string()),
      attachment_fields: v.optional(v.optional(v.string(), 'all')),
      members: v.optional(v.string()),
      member_fields: v.optional(
        v.optional(v.string(), 'avatarHash, fullName, initials and username'),
      ),
      membersVoted: v.optional(v.string()),
      memberVoted_fields: v.optional(
        v.optional(v.string(), 'avatarHash, fullName, initials and username'),
      ),
      checkItemStates: v.optional(v.string()),
      checkItemState_fields: v.optional(v.optional(v.string(), 'all')),
      checklists: v.optional(v.optional(v.string(), 'none')),
      checklist_fields: v.optional(v.optional(v.string(), 'all')),
      board: v.optional(v.string()),
      board_fields: v.optional(
        v.optional(
          v.string(),
          'name, desc, descData, closed, idOrganization, pinned, url and prefs',
        ),
      ),
      list: v.optional(v.string()),
      list_fields: v.optional(v.optional(v.string(), 'all')),
      stickers: v.optional(v.string()),
      sticker_fields: v.optional(v.optional(v.string(), 'all')),
      fields: v.optional(
        v.optional(
          v.string(),
          'badges, checkItemStates, closed, dateLastActivity, desc, descData, due, email, idBoard, idChecklists, idLabels, idList, idMembers, idShort, idAttachmentCover, manualCoverAttachment, labels, name, pos, shortUrl and url',
        ),
      ),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idCard: v.string(),
      key: v.string(),
      token: v.string(),
      closed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      desc: v.optional(v.pipe(v.string(), v.description('a string with a length from 0 to 16384'))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdCard = os
  .route({
    method: 'DELETE',
    path: '/cards/{idCard}',
    tags: ['card'],
    summary: 'deleteCardsByIdCard()',
    successDescription: 'Success',
  })
  .input(v.object({ idCard: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idCard: v.string(),
      entities: v.optional(v.string()),
      display: v.optional(v.string()),
      filter: v.optional(v.optional(v.string(), 'commentCard and updateCard:idList')),
      fields: v.optional(v.optional(v.string(), 'all')),
      limit: v.optional(v.optional(v.string(), '50')),
      format: v.optional(v.optional(v.string(), 'list')),
      since: v.optional(v.string()),
      before: v.optional(v.string()),
      page: v.optional(v.optional(v.string(), '0')),
      idModels: v.optional(v.string()),
      member: v.optional(v.string()),
      member_fields: v.optional(
        v.optional(v.string(), 'avatarHash, fullName, initials and username'),
      ),
      memberCreator: v.optional(v.string()),
      memberCreator_fields: v.optional(
        v.optional(v.string(), 'avatarHash, fullName, initials and username'),
      ),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idCard: v.string(),
      key: v.string(),
      token: v.string(),
      text: v.optional(v.pipe(v.string(), v.description('a string with a length from 1 to 16384'))),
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
    v.object({
      idCard: v.string(),
      idAction: v.string(),
      key: v.string(),
      token: v.string(),
      text: v.optional(v.pipe(v.string(), v.description('a string with a length from 1 to 16384'))),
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
  .input(v.object({ idCard: v.string(), idAction: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idCard: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      filter: v.optional(v.string()),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idCard: v.string(),
      idAttachment: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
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
    v.object({ idCard: v.string(), idAttachment: v.string(), key: v.string(), token: v.string() }),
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
    v.object({
      idCard: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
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
  .input(v.object({ idCard: v.string(), field: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idCard: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idCard: v.string(),
      idChecklistCurrent: v.string(),
      idCheckItem: v.string(),
      key: v.string(),
      token: v.string(),
      idChecklist: v.optional(v.pipe(v.string(), v.description('An id, or null'))),
      name: v.optional(v.pipe(v.string(), v.description('a string with a length from 1 to 16384'))),
      pos: v.optional(
        v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
      ),
      state: v.optional(
        v.pipe(v.string(), v.description('One of: complete, false, incomplete or true')),
      ),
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
    v.object({
      idCard: v.string(),
      idChecklist: v.string(),
      key: v.string(),
      token: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('a string with a length from 1 to 16384'))),
      pos: v.optional(
        v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
      ),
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
    v.object({
      idCard: v.string(),
      idChecklist: v.string(),
      idCheckItem: v.string(),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idCard: v.string(),
      idChecklist: v.string(),
      idCheckItem: v.string(),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idCard: v.string(),
      cards: v.optional(v.optional(v.string(), 'none')),
      card_fields: v.optional(v.optional(v.string(), 'all')),
      checkItems: v.optional(v.optional(v.string(), 'all')),
      checkItem_fields: v.optional(v.optional(v.string(), 'name, nameData, pos and state')),
      filter: v.optional(v.optional(v.string(), 'all')),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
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
      name: v.optional(v.pipe(v.string(), v.description('a string with a length from 0 to 16384'))),
      value: v.optional(
        v.pipe(
          v.string(),
          v.description('The id of the checklist to add to the card, or null to create a new one.'),
        ),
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
    v.object({ idCard: v.string(), idChecklist: v.string(), key: v.string(), token: v.string() }),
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
    v.object({
      idCard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
    v.object({
      idCard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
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
    v.object({
      idCard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description('A date, or null'))),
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
    v.object({
      idCard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description('The id of the label to add'))),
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
  .input(v.object({ idCard: v.string(), idLabel: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idCard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('id of the list the card should be moved to')),
      ),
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
    v.object({
      idCard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('The id of the member to add to the card')),
      ),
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
    v.object({
      idCard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('The id of the member to add to the card')),
      ),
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
  .input(v.object({ idCard: v.string(), idMember: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idCard: v.string(),
      key: v.string(),
      token: v.string(),
      color: v.optional(v.pipe(v.string(), v.description('A valid label color or null'))),
      name: v.optional(v.pipe(v.string(), v.description('a string with a length from 0 to 16384'))),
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
    v.object({
      idCard: v.string(),
      key: v.string(),
      token: v.string(),
      color: v.optional(v.pipe(v.string(), v.description('A valid label color or null'))),
      name: v.optional(v.pipe(v.string(), v.description('a string with a length from 0 to 16384'))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsIdCardLabelsColor = os
  .route({
    method: 'DELETE',
    path: '/cards/{idCard}/labels/{color}',
    tags: ['card'],
    summary: 'deleteCardsLabelsByIdCardByColor()',
    successDescription: 'Success',
  })
  .input(v.object({ idCard: v.string(), color: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idCard: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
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
  .input(v.object({ idCard: v.string(), field: v.string(), key: v.string(), token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsIdCardMarkAssociatedNotificationsRead = os
  .route({
    method: 'POST',
    path: '/cards/{idCard}/markAssociatedNotificationsRead',
    tags: ['card'],
    summary: 'addCardsMarkAssociatedNotificationsReadByIdCard()',
    successDescription: 'Success',
  })
  .input(v.object({ idCard: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idCard: v.string(),
      fields: v.optional(v.optional(v.string(), 'avatarHash, fullName, initials and username')),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idCard: v.string(),
      fields: v.optional(v.optional(v.string(), 'avatarHash, fullName, initials and username')),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idCard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('The id of the member to vote &#39;yes&#39; on the card')),
      ),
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
  .input(v.object({ idCard: v.string(), idMember: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idCard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
      ),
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
    v.object({
      idCard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
      ),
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
    v.object({
      idCard: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idCard: v.string(),
      idSticker: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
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
    v.object({ idCard: v.string(), idSticker: v.string(), key: v.string(), token: v.string() }),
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
    v.object({
      idCard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
  .input(v.object({ idCard: v.string(), field: v.string(), key: v.string(), token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
